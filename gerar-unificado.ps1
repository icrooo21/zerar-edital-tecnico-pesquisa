# Gera uma versão única do site (CSS e JS embutidos) para enviar por WhatsApp.
# Uso: clique com o botão direito -> "Executar com o PowerShell" ou:
#   powershell -NoProfile -ExecutionPolicy Bypass -File .\gerar-unificado.ps1

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
if (-not $root) { $root = (Get-Location).Path }

function Read-Utf8([string]$name) {
  return [System.IO.File]::ReadAllText((Join-Path $root $name), [System.Text.Encoding]::UTF8)
}

$html = Read-Utf8 'index.html'
$css  = Read-Utf8 'styles.css'
$data = Read-Utf8 'data.js'
$app  = Read-Utf8 'app.js'

$out = $html.Replace('<link rel="stylesheet" href="styles.css">', "<style>`n$css`n</style>")
$out = $out.Replace('<script src="data.js"></script>', "<script>`n$data`n</script>")
$out = $out.Replace('<script src="app.js"></script>', "<script>`n$app`n</script>")

if ($out -match 'href="styles\.css"' -or $out -match 'src="data\.js"' -or $out -match 'src="app\.js"') {
  throw 'Falha ao embutir os arquivos. Verifique as tags no index.html.'
}

$dest = Join-Path $root 'zerar-edital-completo.html'
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($dest, $out, $utf8NoBom)

$kb = [Math]::Round((Get-Item $dest).Length / 1KB, 1)
Write-Host "Arquivo gerado: $dest"
Write-Host "Tamanho: $kb KB"
