#!/bin/sh
# Builds the site and publishes dist/ to the gh-pages branch of origin.
# usage: npm run deploy
set -e
cd "$(dirname "$0")/.."
remote=$(git remote get-url origin)
repo=$(basename "$remote" .git)
name=$(git config user.name)
email=$(git config user.email)
BASE_PATH="/$repo/" npm run build
cp dist/index.html dist/404.html # deep links fall back to the app
touch dist/.nojekyll
cd dist
rm -rf .git
git init -q -b gh-pages
git add -A
git -c user.name="$name" -c user.email="$email" commit -q -m "Deploy site"
git -c credential.helper= -c credential.helper='!gh auth git-credential' push -f "$remote" gh-pages
rm -rf .git
