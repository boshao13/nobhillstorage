#!/bin/bash
set -e

KEY=~/Downloads/NOBHILLSTORAGE.pem
HOST=ubuntu@52.90.97.5
BUILD_DIR=/Users/boshao/projects/nobhillstorage/build

echo "Building project..."
npm run build

echo "Uploading build to server..."
scp -i "$KEY" -r "$BUILD_DIR" "$HOST":/home/ubuntu/

echo "Deploying to nginx..."
ssh -i "$KEY" "$HOST" "sudo rm -rf /var/www/html/my-react-app/build && sudo cp -r /home/ubuntu/build /var/www/html/my-react-app/build && sudo systemctl reload nginx"

echo "Deploy complete."
