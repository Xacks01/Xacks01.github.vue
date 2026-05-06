#!/bin/bash
set -e

NODE_VERSION="v20.12.2"
PLATFORM="darwin-arm64"
FILENAME="node-$NODE_VERSION-$PLATFORM.tar.gz"
URL="https://nodejs.org/dist/$NODE_VERSION/$FILENAME"

echo "Downloading Node.js $NODE_VERSION..."
curl -O "$URL"

echo "Extracting..."
tar -xzf "$FILENAME"
mv "node-$NODE_VERSION-$PLATFORM" node_bin

echo "Cleaning up..."
rm "$FILENAME"

echo "Node.js setup complete in ./node_bin"
./node_bin/bin/node -v
./node_bin/bin/npm -v
