const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const { autoUpdater } = require('electron-updater');
const path = require('node:path');
const { spawn } = require('node:child_process');
const ffmpegPath = require('ffmpeg-static');

function createWindow(){
 const win = new BrowserWindow({ width: 1500, height: 940, minWidth: 1050, minHeight: 700, backgroundColor: '#0b0d12', title: 'MEDO CUT PRO', webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, nodeIntegration: false, sandbox: true } });
 if (app.isPackaged) win.loadFile(path.join(__dirname, '../dist/index.html'));
 else win.loadURL('http://127.0.0.1:5173');
}

ipcMain.handle('medocut:export', async (_event, project) => {
 if (!ffmpegPath) throw new Error('تعذر العثور على FFmpeg');
 if (!project || !Array.isArray(project.videoClips) || project.videoClips.length === 0) throw new Error('لا توجد مقاطع فيديو للتصدير');
 const chosen = await dialog.showSaveDialog({ title: 'تصدير الفيديو', defaultPath: 'MEDO-CUT-PRO.mp4', filters: [{ name: 'MP4 Video', extensions: ['mp4'] }] });
 if (chosen.canceled || !chosen.filePath) return { cancelled: true };
 const args = ['-y'];
 const videos = project.videoClips;
 for (const clip of videos) {
   if (!clip.path || !path.isAbsolute(clip.path)) throw new Error('مسار ملف فيديو غير صالح');
   if (clip.kind === 'image') args.push('-loop', '1', '-t', String(Math.max(0.1, clip.length)));
   args.push('-i', clip.path);
 }
 const audios = Array.isArray(project.audioClips) ? project.audioClips : [];
 for (const clip of audios) {
   if (!clip.path || !path.isAbsolute(clip.path)) throw new Error('مسار ملف صوت غير صالح');
   args.push('-i', clip.path);
 }
 const ratio = project.aspect === '9:16' ? '1080:1920' : project.aspect === '1:1' ? '1080:1080' : project.aspect === '4:5' ? '1080:1350' : '1920:1080';
 const filters = [];
 const labels = [];
 const totalVideoDuration = videos.reduce((sum, clip) => sum + Math.max(0.1, Number(clip.length) || 1), 0);
 videos.forEach((clip, i) => {
   const label = 'v' + i;
   filters.push('[' + i + ':v]trim=duration=' + Math.max(0.1, Number(clip.length) || 1) + ',setpts=PTS-STARTPTS,scale=' + ratio.replace(':', ':') + ':force_original_aspect_ratio=decrease,pad=' + ratio + ':(ow-iw)/2:(oh-ih)/2,setsar=1,fps=30[' + label + ']');
   labels.push('[' + label + ']');
 });
 filters.push(labels.join('') + 'concat=n=' + videos.length + ':v=1:a=0[vout]');
 if (audios.length) {
   const audioLabels = [];
   audios.forEach((clip, i) => {
     const inputIndex = videos.length + i;
     const label = 'a' + i;
     const delay = Math.max(0, Math.round((Number(clip.start) || 0) * 1000));
     const volume = Math.max(0, Math.min(1, Number(clip.volume) || 0));
     filters.push('[' + inputIndex + ':a]atrim=duration=' + Math.max(0.1, Number(clip.length) || 1) + ',asetpts=PTS-STARTPTS,volume=' + volume + ',adelay=' + delay + '|' + delay + '[' + label + ']');
     audioLabels.push('[' + label + ']');
   });
   filters.push(audioLabels.join('') + 'amix=inputs=' + audios.length + ':duration=longest:normalize=0,apad[aout]');
 }
 args.push('-filter_complex', filters.join(';'), '-map', '[vout]');
 if (audios.length) args.push('-map', '[aout]');
 args.push('-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart');
 if (audios.length) args.push('-c:a', 'aac', '-b:a', '192k');
 args.push('-t', String(totalVideoDuration), chosen.filePath);
 await new Promise((resolve, reject) => {
   const child = spawn(ffmpegPath, args, { windowsHide: true });
   let error = '';
   child.stderr.on('data', chunk => { error += chunk.toString(); if (error.length > 12000) error = error.slice(-12000); });
   child.on('error', reject);
   child.on('close', code => code === 0 ? resolve() : reject(new Error(error.slice(-1800) || 'FFmpeg انتهى برمز ' + code)));
 });
 return { cancelled: false, filePath: chosen.filePath };
});

function setupAutoUpdates() {
 if (!app.isPackaged) return;
 autoUpdater.autoDownload = true;
 autoUpdater.autoInstallOnAppQuit = true;
 autoUpdater.on('update-available', () => {
   dialog.showMessageBox({ type: 'info', title: 'تحديث جديد', message: 'يوجد تحديث جديد لـ MEDO CUT PRO وسيبدأ تنزيله تلقائياً.' });
 });
 autoUpdater.on('update-downloaded', async () => {
   const result = await dialog.showMessageBox({
     type: 'info',
     buttons: ['إعادة التشغيل والتحديث', 'لاحقاً'],
     defaultId: 0,
     cancelId: 1,
     title: 'التحديث جاهز',
     message: 'تم تنزيل تحديث MEDO CUT PRO. أعد تشغيل البرنامج لتثبيته.'
   });
   if (result.response === 0) autoUpdater.quitAndInstall();
 });
 autoUpdater.on('error', (error) => {
   console.error('MEDO CUT PRO updater error:', error);
 });
 setTimeout(() => {
   autoUpdater.checkForUpdates().catch(error => console.error('Update check failed:', error));
 }, 5000);
}

app.whenReady().then(()=>{
 createWindow();
 setupAutoUpdates();
 app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});
});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit();});
