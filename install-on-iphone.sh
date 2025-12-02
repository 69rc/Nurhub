#!/bin/bash

# Quran App - iPhone Installation Script
# This script helps you install the app on your iPhone

echo "🕌 Quran App - iPhone Installation Helper"
echo "=========================================="
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to print colored output
print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Check if Node.js is installed
echo ""
print_info "Checking prerequisites..."
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed!"
    echo "Please install Node.js from: https://nodejs.org/"
    exit 1
fi
print_success "Node.js is installed ($(node --version))"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed!"
    exit 1
fi
print_success "npm is installed ($(npm --version))"

# Main menu
echo ""
echo "Choose installation method:"
echo ""
echo "1) 🚀 Quick Start with Expo Go (Recommended for testing)"
echo "   - Fastest method"
echo "   - No build required"
echo "   - Requires Expo Go app on iPhone"
echo ""
echo "2) 🔨 Development Build"
echo "   - Full native features"
echo "   - Requires build process"
echo ""
echo "3) 📦 Production Build (TestFlight)"
echo "   - Complete installation"
echo "   - Requires Apple Developer account"
echo ""
echo "4) 📚 View Installation Guide"
echo ""
echo "5) ❌ Exit"
echo ""

read -p "Enter your choice (1-5): " choice

case $choice in
    1)
        echo ""
        print_info "Starting Quick Installation with Expo Go..."
        echo ""
        
        # Install dependencies
        print_info "Installing dependencies..."
        npm install
        
        if [ $? -eq 0 ]; then
            print_success "Dependencies installed!"
        else
            print_error "Failed to install dependencies"
            exit 1
        fi
        
        echo ""
        print_info "Starting Expo development server..."
        echo ""
        print_warning "IMPORTANT: Make sure your iPhone and Mac are on the SAME WiFi network!"
        echo ""
        print_info "On your iPhone:"
        echo "  1. Install 'Expo Go' from App Store"
        echo "  2. Open Expo Go app"
        echo "  3. Tap 'Scan QR Code'"
        echo "  4. Scan the QR code that will appear below"
        echo ""
        read -p "Press Enter when ready to start..."
        
        npm start
        ;;
        
    2)
        echo ""
        print_info "Starting Development Build..."
        echo ""
        
        # Check if EAS CLI is installed
        if ! command -v eas &> /dev/null; then
            print_warning "EAS CLI not found. Installing..."
            npm install -g eas-cli
        fi
        
        print_info "Logging in to Expo..."
        eas login
        
        print_info "Starting build process..."
        print_warning "This will take 10-30 minutes..."
        eas build --profile development --platform ios
        
        print_success "Build complete!"
        print_info "Check your email for the download link"
        ;;
        
    3)
        echo ""
        print_info "Starting Production Build..."
        echo ""
        
        # Check if EAS CLI is installed
        if ! command -v eas &> /dev/null; then
            print_warning "EAS CLI not found. Installing..."
            npm install -g eas-cli
        fi
        
        print_warning "This requires an Apple Developer account (\$99/year)"
        read -p "Do you have an Apple Developer account? (y/n): " has_account
        
        if [ "$has_account" != "y" ]; then
            print_error "You need an Apple Developer account for production builds"
            print_info "Sign up at: https://developer.apple.com"
            exit 1
        fi
        
        print_info "Logging in to Expo..."
        eas login
        
        print_info "Starting production build..."
        print_warning "This will take 10-30 minutes..."
        eas build --platform ios --profile production
        
        print_success "Build complete!"
        print_info "The app will be available in App Store Connect"
        print_info "Install TestFlight on your iPhone to test"
        ;;
        
    4)
        echo ""
        print_info "Opening installation guide..."
        if [ -f "INSTALL_ON_IPHONE.md" ]; then
            cat INSTALL_ON_IPHONE.md
        else
            print_error "Installation guide not found!"
        fi
        ;;
        
    5)
        echo ""
        print_info "Goodbye! 👋"
        exit 0
        ;;
        
    *)
        print_error "Invalid choice!"
        exit 1
        ;;
esac
