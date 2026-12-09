; Inno Setup 6 Script for Deutschreise 6 Z-Kitap v4.0
#define MyAppName "Deutschreise 6 Z-Kitap"
#define MyAppVersion "4.1.0"
#define MyAppPublisher "Enes Asaf Egitim Projeleri"
#define MyAppURL "https://github.com/mahmut715mahmut-lab/almanca-6"
#define MyAppExeName "Deutschreise6_ZKitap.exe"

[Setup]
AppId={{8D6E4A21-9B14-4C8E-A7C3-2E4D917A6B40}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppVerName={#MyAppName} v{#MyAppVersion}
AppPublisher={#MyAppPublisher}
AppPublisherURL={#MyAppURL}
AppSupportURL={#MyAppURL}
AppUpdatesURL={#MyAppURL}/releases
DefaultDirName={localappdata}\Programs\Deutschreise 6 Z-Kitap
DefaultGroupName={#MyAppName}
AllowNoIcons=yes
OutputDir=E:\kitapla ilgili herşey
OutputBaseFilename=Deutschreise6_ZKitap_Setup_v4.1
SetupIconFile=E:\kitapla ilgili herşey\assets\app_icon.ico
UninstallDisplayIcon={app}\{#MyAppExeName}
Compression=lzma2/fast
SolidCompression=yes
WizardStyle=modern
PrivilegesRequired=lowest

[Languages]
Name: "turkish"; MessagesFile: "compiler:Languages\Turkish.isl"
Name: "english"; MessagesFile: "compiler:Default.isl"

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"; GroupDescription: "{cm:AdditionalIcons}"

[Files]
Source: "E:\kitapla ilgili herşey\{#MyAppExeName}"; DestDir: "{app}"; Flags: ignoreversion

[Icons]
Name: "{group}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"; IconFilename: "{app}\{#MyAppExeName}"
Name: "{group}\Programi Kaldir"; Filename: "{uninstallexe}"
Name: "{autodesktop}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"; IconFilename: "{app}\{#MyAppExeName}"; Tasks: desktopicon

[Run]
Filename: "{app}\{#MyAppExeName}"; Description: "{cm:LaunchProgram,{#StringChange(MyAppName, '&', '&&')}}"; Flags: nowait postinstall skipifsilent
