$files = Get-ChildItem -Recurse -Include *.tsx, *.ts, *.css
foreach ($f in $files) {
  $content = Get-Content $f.FullName -Raw
  
  # Hovers to Raspberry
  $content = $content -replace "hover:border-\[#ccff00\]", "hover:border-[#f43f5e]"
  $content = $content -replace "hover:bg-\[#ccff00\]", "hover:bg-[#f43f5e]"
  $content = $content -replace "hover:text-\[#ccff00\]", "hover:text-[#f43f5e]"
  $content = $content -replace "group-hover:border-\[#ccff00\]", "group-hover:border-[#f43f5e]"
  $content = $content -replace "group-hover/icon:border-\[#ccff00\]", "group-hover/icon:border-[#f43f5e]"
  $content = $content -replace "group-hover:bg-\[#ccff00\]", "group-hover:bg-[#f43f5e]"
  $content = $content -replace "group-hover/icon:bg-\[#ccff00\]", "group-hover/icon:bg-[#f43f5e]"
  $content = $content -replace "group-hover:text-\[#ccff00\]", "group-hover:text-[#f43f5e]"
  
  # The rest to Violet
  $content = $content -replace "#ccff00", "#8b5cf6"
  $content = $content -replace "#aacc00", "#e11d48"
  
  Set-Content -Path $f.FullName -Value $content -NoNewline
}
