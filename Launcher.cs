using System;
using System.IO;
using System.Diagnostics;
using System.Windows.Forms;
class Launcher {
 [STAThread] static void Main(){
  try {
   string root=AppDomain.CurrentDomain.BaseDirectory;
   string project=File.ReadAllText(Path.Combine(root,"project.txt")).Trim();
   string url=new Uri(Path.Combine(root,"public","index.html")).AbsoluteUri;
   if(project!="DEMO"){
    if(!System.Text.RegularExpressions.Regex.IsMatch(project,@"^[a-z][a-z0-9-]{4,28}[a-z0-9]$"))throw new Exception("Set project.txt to DEMO or your Firebase project ID.");
    url="https://"+project+".web.app/";
   }
   foreach(string browser in new[]{"Microsoft\\Edge\\Application\\msedge.exe","Google\\Chrome\\Application\\chrome.exe","BraveSoftware\\Brave-Browser\\Application\\brave.exe"})
    foreach(string folder in new[]{"ProgramFiles(x86)","ProgramFiles","LOCALAPPDATA"}){
     string exe=Path.Combine(Environment.GetEnvironmentVariable(folder)??"",browser);
     if(File.Exists(exe)){Process.Start(exe,"--app=\""+url+"\" --window-size=1370,900");return;}
    }
   Process.Start(url);
  }catch(Exception e){MessageBox.Show(e.Message,"LC Fitness");}
 }
}
