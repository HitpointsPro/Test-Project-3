import os
import shutil

def setup_project():
    """Setup the project structure"""
    # Create .dist folder if it doesn't exist
    dist_folder = '.dist'
    if not os.path.exists(dist_folder):
        os.makedirs(dist_folder)
        print(f"Created {dist_folder} folder")
    
    # Files to copy to .dist
    files_to_copy = ['index.html', 'styles.css', 'script.js']
    
    for file in files_to_copy:
        if os.path.exists(file):
            shutil.copy2(file, os.path.join(dist_folder, file))
            print(f"Copied {file} to {dist_folder}")
        else:
            print(f"Warning: {file} not found")
    
    # Also copy README and requirements
    if os.path.exists('README.md'):
        shutil.copy2('README.md', os.path.join(dist_folder, 'README.md'))
        print("Copied README.md to .dist")
    
    if os.path.exists('requirements.txt'):
        shutil.copy2('requirements.txt', os.path.join(dist_folder, 'requirements.txt'))
        print("Copied requirements.txt to .dist")

def main():
    """Main function to set up the project"""
    print("Setting up Web App Prompt Generator...")
    
    # Setup project structure
    setup_project()
    
    print("Project setup complete!")
    print("Files are located in the .dist folder")

if __name__ == "__main__":
    main()
