; The sign-in entry, written after Spud's own files are copied.
;
; Spud does not bundle or install virtual-cable drivers. They are VB-Audio's
; signed kernel drivers, the A+B pack is licensed per machine, and putting them
; in the build would be redistributing somebody else's driver. The README points
; at <https://vb-audio.com/Cable/> instead; the build never carries a driver.

Var SpudWasInstalled

!macro NSIS_HOOK_PREINSTALL
  ; Asked before the files are copied: is this an update or a first install?
  StrCpy $SpudWasInstalled 0
  IfFileExists "$INSTDIR\spud.exe" 0 +2
    StrCpy $SpudWasInstalled 1
!macroend

!macro NSIS_HOOK_POSTINSTALL
  ; The sign-in entry, naming the copy that was just installed: a fresh install
  ; then comes back after a reboot without being asked for it. Spud's own
  ; Settings switch writes the same value, so the two agree.
  ;
  ; An entry that already names this executable is left exactly as it is, so
  ; running the installer again changes nothing. One that names a different path
  ; — an older install folder, or the build output somebody had it pointed at
  ; while trying the app — is rewritten, because otherwise it stays aimed at a
  ; binary that is about to disappear.
  ReadRegStr $R9 HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "Spud"
  StrCmp $R9 "" 0 spud_signin_compare
    ; No entry. On anything but the first install that is the user's choice.
    ; The marker outlives an uninstall-then-install upgrade.
    StrCmp $SpudWasInstalled 1 spud_signin_done
    ReadRegStr $R8 HKCU "Software\Spud" "SignInOffered"
    StrCmp $R8 "" spud_signin_write spud_signin_done
  spud_signin_compare:
    ; Stored as `"C:\...\spud.exe" --tray`: drop the flag and compare the
    ; executable it names with the one just installed.
    StrCpy $R7 $R9 -7
    StrCmp $R7 '"$INSTDIR\spud.exe"' spud_signin_done
  spud_signin_write:
    WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "Spud" '"$INSTDIR\spud.exe" --tray'
  spud_signin_done:
  WriteRegStr HKCU "Software\Spud" "SignInOffered" "1"
!macroend

!macro NSIS_HOOK_PREUNINSTALL
  ; Left behind, this would have Windows try to launch a deleted executable at
  ; every sign-in.
  ; An update must leave it as the user had it.
  ${If} $UpdateMode <> 1
    DeleteRegValue HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "Spud"
  ${EndIf}
!macroend
