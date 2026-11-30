param([Parameter(Mandatory)][string]$Repository, [Parameter(Mandatory)][string]$Copy)
$ErrorActionPreference='Stop'
function Edit-Harness([string]$Path, [string]$Old, [string]$New) {
  $textF12=[IO.File]::ReadAllText($Path)
  if(!$textF12.Contains($Old)) { throw "Falta fragmento de harness en $Path" }
  [IO.File]::WriteAllText($Path,$textF12.Replace($Old,$New))
}
New-Item -ItemType Directory -Force "$Copy/e2e/f10","$Copy/docs/mdd/evidencias/f12" | Out-Null
Copy-Item "$Repository/e2e/f10/profiles.spec.ts","$Repository/e2e/f10/prepare-fixture.mjs" "$Copy/e2e/f10"
Copy-Item "$Repository/playwright.f10.config.ts" "$Copy"
Copy-Item "$Repository/e2e/accounts/onboarding.spec.ts","$Repository/e2e/accounts/session-cookie-assertion.ts" "$Copy/e2e/accounts"
Copy-Item "$Repository/docs/mdd/evidencias/f11/observar.mjs" "$Copy/docs/mdd/evidencias/f12"
Edit-Harness "$Copy/e2e/f10/prepare-fixture.mjs" 'const suffix = randomUUID().slice(0, 8);' 'const suffix = "120000a0";'
Edit-Harness "$Copy/e2e/f10/profiles.spec.ts" 'await expect(worker.getByText(/Entrega confirmada/).first()).toBeVisible();' 'const ack = worker.getByText(/Entrega confirmada/).first(); if (process.env.F12_VERSION === "v0") await expect(ack).toBeHidden(); else await expect(ack).toBeVisible(); const ackVisible = await ack.isVisible();'
Edit-Harness "$Copy/e2e/f10/profiles.spec.ts" 'ackVisible:true' 'ackVisible'
$obsF12="$Copy/docs/mdd/evidencias/f12/observar.mjs"
Edit-Harness $obsF12 'on_hand: 1, reserved: 0' 'on_hand: 0, reserved: 0'
Edit-Harness $obsF12 'item.available === 1' 'item.available === 0'
Edit-Harness $obsF12 'writeFileSync(output, JSON.stringify(normalize({' 'const original = {'
Edit-Harness $obsF12 '  }), null, 2) + "\n");' '  }; writeFileSync(output + ".original.json", JSON.stringify(original, null, 2) + "\n"); writeFileSync(output, JSON.stringify(normalize(original), null, 2) + "\n");'
