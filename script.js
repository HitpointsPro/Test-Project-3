// DOM Elements
const promptForm = document.getElementById('promptForm');
const generatedPrompt = document.getElementById('generatedPrompt');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');

// Sample templates for different application types
const appTemplates = {
    'web-app': "Create a modern web application with the following specifications:\n\n- Application Type: Web Application\n- Purpose: {purpose}\n- Target Audience: {audience}\n- Key Features: {features}\n- Technology Stack: {techStack}\n- Design Style: {designStyle}\n\nThe application should be responsive, user-friendly, and follow modern web development practices. Include appropriate UI components, navigation structure, and ensure optimal performance.",
    
    'mobile-app': "Design a mobile application with the following specifications:\n\n- Application Type: Mobile Application\n- Purpose: {purpose}\n- Target Audience: {audience}\n- Key Features: {features}\n- Technology Stack: {techStack}\n- Design Style: {designStyle}\n\nThe app should be optimized for mobile devices, have intuitive user interface, and provide seamless user experience. Consider platform-specific design guidelines (iOS/Android).",
    
    'dashboard': "Develop a comprehensive dashboard application with the following specifications:\n\n- Application Type: Dashboard\n- Purpose: {purpose}\n- Target Audience: {audience}\n- Key Features: {features}\n- Technology Stack: {techStack}\n- Design Style: {designStyle}\n\nThe dashboard should include data visualization components, real-time updates, and customizable widgets. Ensure the interface is clean and informative.",
    
    'ecommerce': "Build an e-commerce platform with the following specifications:\n\n- Application Type: E-commerce Site\n- Purpose: {purpose}\n- Target Audience: {audience}\n- Key Features: {features}\n- Technology Stack: {techStack}\n- Design Style: {designStyle}\n\nThe platform should include product catalog, shopping cart functionality, user accounts, payment processing, and inventory management. Focus on user experience and security.",
    
    'blog': "Create a blog platform with the following specifications:\n\n- Application Type: Blog\n- Purpose: {purpose}\n- Target Audience: {audience}\n- Key Features: {features}\n- Technology Stack: {techStack}\n- Design Style: {designStyle}\n\nThe platform should support content creation, user comments, categories, tags, and SEO optimization. Include a clean and readable design for content consumption.",
    
    'portfolio': "Design a portfolio website with the following specifications:\n\n- Application Type: Portfolio\n- Purpose: {purpose}\n- Target Audience: {audience}\n- Key Features: {features}\n- Technology Stack: {techStack}\n- Design Style: {designStyle}\n\nThe portfolio should showcase work effectively, include contact information, and be visually appealing. Consider responsive design for all devices."
};

// Generate prompt function
function generatePrompt() {
    // Get form values
    const appType = document.getElementById('appType').value;
    const purpose = document.getElementById('appPurpose').value || 'General application';
    const audience = document.getElementById('targetAudience').value || 'General users';
    const features = document.getElementById('features').value || 'Basic functionality';
    const techStack = document.getElementById('techStack').value || 'Modern web technologies';
    const designStyle = document.getElementById('designStyle').value || 'Modern';
    
    // Get template
    let template = appTemplates[appType] || appTemplates['web-app'];
    
    // Replace placeholders with actual values
    let prompt = template
        .replace('{purpose}', purpose)
        .replace('{audience}', audience)
        .replace('{features}', features)
        .replace('{techStack}', techStack)
        .replace('{designStyle}', designStyle);
    
    // Display the generated prompt
    generatedPrompt.textContent = prompt;
}

// Copy to clipboard function
function copyToClipboard() {
    const text = generatedPrompt.textContent;
    if (text) {
        navigator.clipboard.writeText(text).then(() => {
            // Show feedback
            const originalText = copyBtn.textContent;
            copyBtn.textContent = 'Copied!';
            setTimeout(() => {
                copyBtn.textContent = originalText;
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy: ', err);
        });
    }
}

// Event listeners
promptForm.addEventListener('submit', function(e) {
    e.preventDefault();
    generatePrompt();
});

generateBtn.addEventListener('click', generatePrompt);

copyBtn.addEventListener('click', copyToClipboard);

// Initialize with a sample prompt
window.addEventListener('load', generatePrompt);