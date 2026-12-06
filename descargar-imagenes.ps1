# Descarga las fotografías del sitio a public/images.
# Son fotos libres de Unsplash (licencia Unsplash: uso comercial
# permitido, sin atribución obligatoria). Créditos en
# public/images/CREDITOS.md.
#
# Uso, desde la carpeta del proyecto:
#   powershell -ExecutionPolicy Bypass -File descargar-imagenes.ps1

$ErrorActionPreference = 'Stop'
$destino = Join-Path $PSScriptRoot 'public/images'
New-Item -ItemType Directory -Force -Path $destino | Out-Null

# nombre del archivo, id de la imagen en el CDN de Unsplash, ancho
$fotos = @(
  @('hero-proceso.jpg',         'photo-1513828646384-e4d8ec30d2bb', 2400),
  @('planta-tanques.jpg',       'photo-1528823872057-9c018a7a7553', 2400),
  @('robots-linea.jpg',         'photo-1647427060118-4911c9821b82', 2400),
  @('sala-control.jpg',         'photo-1639313521811-fdfb1c040ddb', 2400),
  @('robot-celda.jpg',          'photo-1658219377461-956189f62c71', 1000),
  @('tablero-instrumentos.jpg', 'photo-1655204903983-73007f15cb3e', 1000),
  @('linea-proceso.jpg',        'photo-1651525670099-f828fb5478a5', 1000),
  @('quesos.jpg',               'photo-1781785165275-6ac4deea7a9b', 1200),
  @('equipo-ingenieria.jpg',    'photo-1581091212991-8891c7d4bd9b', 2000)
)

foreach ($foto in $fotos) {
  $archivo = Join-Path $destino $foto[0]
  $url = "https://images.unsplash.com/$($foto[1])?w=$($foto[2])&q=80&fm=jpg&fit=max"
  Write-Host "Descargando $($foto[0])..."
  Invoke-WebRequest -Uri $url -OutFile $archivo -UseBasicParsing
}

Write-Host "Listo: $($fotos.Count) imágenes en $destino"
