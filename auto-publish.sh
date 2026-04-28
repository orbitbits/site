#!/usr/bin/env sh

git add .;
git commit -m "$(date +Date:%Y-%m-%d-Time:%H:%M:%S)";
git push
