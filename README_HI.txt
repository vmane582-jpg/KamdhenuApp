KAMDHENU MINING MANAGER - ANDROID PROJECT

Yeh Android Studio project hai. Is environment mein Android SDK/Gradle build tools maujood nahi hain,
isliye yahan se installable APK compile/sign nahi ho saka.

APK banane ke steps:
1. Android Studio install karein (Windows/Mac/Linux).
2. Is ZIP ko extract karein.
3. Android Studio > Open > extracted KamdhenuMiningManager folder.
4. Gradle sync complete hone dein; Android SDK Platform 35 install karne ko kahe to install karein.
5. Build > Build Bundle(s) / APK(s) > Build APK(s).
6. APK app/build/outputs/apk/debug/app-debug.apk mein milega.
7. APK phone mein bhejkar install karein. Phone par 'Install unknown apps' permission allow karni pad sakti hai.

IMPORTANT:
- App ka data abhi isi device ke app storage mein rahega.
- Real owner/accountant login, cloud sync aur shared database abhi included nahi hain.
- Data ka regular JSON backup zaroor lein.
