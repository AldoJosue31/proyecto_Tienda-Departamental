"""Desde la raíz, py -3 docs/mdd/evidencias/f15/verificar.py. Solo lee Git."""
import collections, io, json, os, posixpath, re, shutil, subprocess, tempfile, zipfile
from pathlib import Path
from urllib.parse import unquote
from xml.etree import ElementTree

BASE = "58c6897"
def git(*args):
    return subprocess.check_output(["git", *args])
def lines(*args):
    return git(*args).decode().splitlines()
def blob(rev, path):
    return git("show", f"{rev}:{path}")

refs = "main origin/main fc297e3 9236355 6ef0b35 fbd932c 3770cac 8495031 de7165d ee851df 2916b7a aa2de15 ffd2687 0fc406b 58c6897".split()
r = {"commitArbolPadres": {ref: lines("show","-s","--format=%H %T %P",ref)[0] for ref in refs}}
r["ascendencia"] = {a+".."+b: subprocess.run(["git","merge-base","--is-ancestor",a,b]).returncode==0 for a,b in zip(refs,refs[1:])}
r["baseComunV1V2"] = lines("merge-base","6ef0b35","8495031")[0]
r["deltas"] = {a+".."+b: lines("diff","--name-status",a,b) for a,b in [
    ("3770cac","8495031"),("de7165d","ee851df"),("2916b7a","aa2de15"),("aa2de15","ffd2687"),("0fc406b",BASE)]}
r["deltaV1VsReaplicadoFueraDocs"] = lines("diff","--name-only","6ef0b35","fbd932c","--",".",":(exclude)docs/**")
paths=set(lines("ls-tree","-r","--name-only",BASE))
r["fueraDocsYReadme"]=sum(not p.startswith("docs/") and p!="README.md" for p in paths)
workflow=blob(BASE,".github/workflows/ci.yml")
r["workflowPrevioEsPrefijoExacto"]=workflow.startswith(blob("de7165d",".github/workflows/ci.yml"))
bash=Path(shutil.which("git")).resolve().parents[1]/"bin"/"bash.exe" if os.name=="nt" else Path(shutil.which("bash"))
script="\n".join(s[10:] for s in workflow.decode().split("shell: bash\n        run: |\n")[1].splitlines())
jobs=["WEB_RESULT","SERVICES_RESULT","RELEASE_RESULT","MDD_RESULT"]
cases={}
with tempfile.TemporaryDirectory() as tmp:
    for job,state in [(jobs[0],"success")]+[(j,s) for j in jobs for s in ["failure","skipped","cancelled",""]]:
        env=dict(os.environ,**dict.fromkeys(jobs,"success"),GITHUB_SHA=BASE,GITHUB_STEP_SUMMARY="summary")
        env[job]=state
        cases[job+"="+(state or "missing")]=subprocess.run([str(bash),"-c",script],env=env,cwd=tmp).returncode
r["agregadorShellLocal"]=cases

docs=sorted(p for p in paths if p.endswith(".md") and (p=="README.md" or p.startswith("docs/mdd/")) and "/evidencias/" not in p)
dirs={str(parent).replace(chr(92), "/") for p in paths for parent in Path(p).parents}
bad=[]
n=0
for doc in docs:
    source=re.sub(r"^\s*~~~.*?^\s*~~~", "",blob(BASE,doc).decode("utf-8-sig"),flags=re.S|re.M)
    for target in re.findall(r"\]\(([^()\s]+)\)",source):
        if re.match(r"^[a-zA-Z][a-zA-Z+.-]*:",target): continue
        p=unquote(target.partition("#")[0])
        dest=posixpath.normpath(posixpath.join(posixpath.dirname(doc),p)) if p else doc
        n+=1
        if dest not in paths and dest not in dirs: bad.append([doc,target])
r["enlacesSinFragmentos"]={"documentos":len(docs),"rutas":n,"ausentes":bad}

objects=dict(row.partition(" ")[::2] for row in lines("rev-list","--objects","--all"))
current={row.split(b"\t",1)[0].split()[2].decode() for row in git("ls-tree","-r",BASE).splitlines()}
reachable=set(row.split(" ",1)[0] for row in lines("rev-list","--objects",BASE))
rules={"firmaProveedorOClavePrivada":rb"-----BEGIN (?:RSA |EC |OPENSSH |DSA |ENCRYPTED )?PRIVATE KEY-----|(?:gh[pousr]_|github_pat_|sk_live_|AKIA)[A-Za-z0-9_]{16,}",
       "jwtCompacto":rb"eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{12,}",
       "rutaConCuenta":rb"(?i)(?:[A-Z]:[\\/]+Users[\\/]+|/(?:Users|home)/)[A-Za-z0-9._-]+",
       "asignacionPasswordLiteralIndicativa":rb'''(?i)(?:password|passwd)["']?\s*[:=]\s*["'][^"'$\r\n]{5,64}["']'''}
counts=collections.defaultdict(collections.Counter)
fields={}
proc=subprocess.Popen(["git","cat-file","--batch"],stdin=subprocess.PIPE,stdout=subprocess.PIPE)
for oid,path in objects.items():
    proc.stdin.write(oid.encode()+b"\n")
    proc.stdin.flush()
    _,kind,size=proc.stdout.readline().split()
    data=proc.stdout.read(int(size))
    assert proc.stdout.read(1)==b"\n"
    if kind!=b"blob": continue
    metrics=["blobs"]
    if len(data)>=5000000: metrics.append("alMenos5MB")
    if b"\x00" not in data:
        metrics.append("texto")
        metrics.extend(k for k,v in rules.items() if re.search(v,data))
    if path.lower().endswith(".docx") and oid in current:
        xml=zipfile.ZipFile(io.BytesIO(data)).read("docProps/core.xml")
        fields[path]=[x.tag.split("}")[-1] for x in ElementTree.fromstring(xml) if x.text]
    for group in ["todasRefs"]+(["historiaCandidata"] if oid in reachable else [])+(["arbolF14"] if oid in current else []):
        counts[group].update(metrics)
proc.stdin.close()
proc.wait()
r["publicacion"]={"blobsUnicos":counts,"camposWord":fields,"archivosEntorno":[p for p in sorted(paths) if posixpath.basename(p).startswith(".env")],
    "archivosAutenticacionPorNombre":[p for p in sorted(paths) if re.search(r"(?i)(?:\.har|\.pem|\.key|storageState\.json|auth\.json|\.pfx|\.p12)$",p)],
    "logs":sum(p.endswith(".log") for p in paths),"png":sum(p.endswith(".png") for p in paths),
    "identidadesAutorUnicas":len(set(lines("log","--all","--format=%aN <%aE>")))}
# Abrir la distribución limpia sin escribir el árbol ni instalar paquetes.
with zipfile.ZipFile(io.BytesIO(git("archive","--format=zip",BASE))) as archive:
    package=json.loads(archive.read("package.json"))
    demo="docs/mdd/GUIA_DEMOSTRACION.md"
    targets=re.findall(r"\]\(([^()\s]+)\)",archive.read(demo).decode())
    resolved=[posixpath.normpath(posixpath.join("docs/mdd",t.split("#")[0])) for t in targets if not t.startswith(("https:","#"))]
    r["guiaDesdeArchivoGit"]={"sha":BASE,"destinosLegibles":sum(bool(archive.read(p)) for p in resolved),
        "destinos":len(resolved),"comandosMdd":sorted(k for k in package["scripts"] if k.startswith("mdd:"))}

hist_paths=set(lines("log","--all","--format=","--name-only","--no-renames"))
r["publicacion"]["nombresEntornoHistoricos"]=sorted(p for p in hist_paths if posixpath.basename(p).startswith(".env"))
r["publicacion"]["nombresAutenticacionHistoricos"]=sorted(p for p in hist_paths if re.search(r"(?i)(?:\.har|\.pem|\.key|storageState\.json|auth\.json|\.pfx|\.p12)$",p))
print(json.dumps(r,ensure_ascii=False,indent=2))
