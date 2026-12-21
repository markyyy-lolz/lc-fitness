using System;
using System.IO;
using System.Diagnostics;
using System.Windows.Forms;
class Launcher {
 [STAThread] static void Main(string[] args){
  try {
   string root=AppDomain.CurrentDomain.BaseDirectory;
   bool kiosk=Path.GetFileNameWithoutExtension(Application.ExecutablePath).EndsWith("Kiosk",StringComparison.OrdinalIgnoreCase)||Array.IndexOf(args,"--kiosk")>=0;
   bool demo=Array.IndexOf(args,"--demo")>=0;
   string page=kiosk?"kiosk.html":"index.html";
   string url=demo?new Uri(Path.Combine(root,"docs",page)).AbsoluteUri:"https://markyyy-lolz.github.io/lc-fitness/"+page;
   string profile=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"LCFitness",demo?"KioskDemo":"Kiosk");
   foreach(string browser in new[]{"Microsoft\\Edge\\Application\\msedge.exe","Google\\Chrome\\Application\\chrome.exe","BraveSoftware\\Brave-Browser\\Application\\brave.exe"})
    foreach(string folder in new[]{"ProgramFiles(x86)","ProgramFiles","LOCALAPPDATA"}){
     string exe=Path.Combine(Environment.GetEnvironmentVariable(folder)??"",browser);
     if(File.Exists(exe)){
      string flags="--app=\""+url+"\" --window-size=1370,900";
      if(kiosk){
       flags="--no-first-run --no-default-browser-check --user-data-dir=\""+profile+"\" --kiosk \""+url+"\"";
       if(browser.Contains("msedge"))flags+=" --edge-kiosk-type=fullscreen";
       else flags+=" --incognito";
      }
      Process.Start(exe,flags);return;
     }
    }
   if(kiosk)throw new Exception("Install Edge, Chrome or Brave to use full-screen kiosk mode.");
   Process.Start(url);
  }catch(Exception e){MessageBox.Show(e.Message,"LC Fitness");}
 }
}
