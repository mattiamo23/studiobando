$all = Get-Content "c:\Users\Mattia\Desktop\progetti-drive-vscode\studio-bando\all_texts.txt" -Raw -Encoding UTF8
$sections = $all -split "(?==== FILE: )"
foreach($s in $sections) {
  if($s -match "^=== FILE: (tmp_[^\s=]+\.txt) ===") {
    $fname = $matches[1].Trim()
    $outpath = "c:\Users\Mattia\Desktop\progetti-drive-vscode\studio-bando\extracted_$fname"
    [System.IO.File]::WriteAllText($outpath, $s, [System.Text.Encoding]::UTF8)
    Write-Host "Extracted: $fname"
  }
}
Write-Host "Done"
