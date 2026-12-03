"""Builds public/index.html from page.html (the design, kept the same as the shared preview).

Run: python3 build.py
"""
import pathlib
here = pathlib.Path(__file__).parent
page = (here / 'page.html').read_text(encoding='utf-8')
head = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="Hebballi Estate, Chikmagalur. Single-estate coffee and guided plantation tours with the owner.">
<link rel="icon" type="image/png" href="photos/hebballi-logo.png">
<style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>
<script defer src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"></script>
<script defer src="https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"></script>
<script defer src="/firebase.js"></script>
<script src="/products.js"></script>
</head>
<body>
'''
out = head + page.replace('Concept design. Bag, quiz and sign-up are working demos.', 'Shop checkout coming soon. Tour requests and sign-ups go straight to the estate team.') + '\n</body>\n</html>\n'
(here / 'public' / 'index.html').write_text(out, encoding='utf-8')
print('built public/index.html', len(out))
