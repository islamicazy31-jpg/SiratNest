# SiratNest — Starter PWA

## ফাইলের কাজ
1. `index.html` — অ্যাপের মূল পেজ ও কনটেন্টের কাঠামো।
2. `style.css` — রং, ফন্ট, কার্ড, মোবাইল/ডেস্কটপ ডিজাইন।
3. `app.js` — বাংলা/ইংরেজি বদল, সার্চ ও ক্যাটাগরি ফিল্টার।
4. `manifest.json` — PWA পরিচিতি ও ইনস্টল সেটিংস।
5. `sw.js` — প্রাথমিক offline cache।
6. `assets/icon.svg` — অ্যাপ আইকন।
7. `README.md` — এই নির্দেশিকা।

## GitHub-এ আপলোড
1. GitHub-এ নতুন repository তৈরি করুন: `siratnest`।
2. এই ZIP extract করুন।
3. ভেতরের `index.html`, `style.css`, `app.js`, `manifest.json`, `sw.js`, `README.md` এবং `assets` ফোল্ডার repository-র root-এ upload করুন।
4. Commit changes দিন।
5. GitHub Pages চালু করে HTTPS লিংক তৈরি করুন।
6. সেই HTTPS লিংক PWA Builder-এ দিন।
7. PWA Builder-এর validation/report-এ যেসব manifest বা Android package সমস্যা দেখাবে সেগুলো ঠিক করুন।
8. Play Store-এর জন্য Android App Bundle (AAB), package ID, signing key ও Play Console-এর বর্তমান শর্ত পূরণ করুন।
9. Digital Asset Links-এর জন্য নিজের final package name ও SHA-256 signing fingerprint দিয়ে `/.well-known/assetlinks.json` তৈরি করুন। placeholder দিয়ে প্রকাশ করবেন না।
10. Play Console-এ listing, screenshots, privacy policy, data safety ও প্রয়োজনীয় testing সম্পন্ন করে release দিন।

## গুরুত্বপূর্ণ কনটেন্ট সতর্কতা
এই starter-এ কোনো হাদিসের বাণী বানিয়ে যোগ করা হয়নি। প্রকাশের আগে প্রতিটি হাদিসের আরবি মূল, অনুবাদ, গ্রন্থের নাম, হাদিস নম্বর, মান/গ্রেড এবং ব্যবহৃত সংস্করণের তথ্য নির্ভরযোগ্য উৎস থেকে যাচাই করে যোগ করতে হবে। অনুবাদ/ডেটাবেসের লাইসেন্সও যাচাই করুন।

## পরবর্তী কাজ
- যাচাই করা হাদিস ডেটাসেট যুক্ত করা
- হাদিসের বিস্তারিত পৃষ্ঠা ও bookmark
- দোয়া/যিকির, কুরআন, নামাজের সময় ও কিবলা
- privacy policy এবং support/contact page
- PWA Builder-এর জন্য 192px/512px PNG icons
