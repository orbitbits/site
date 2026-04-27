#!/usr/bin/env sh

git add .;
git commit -m "$(date +Date:%Y-%m-%d_Time:%H:%M:%S)";
git push
