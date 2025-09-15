// Prompt templates for different business categories
const promptTemplates = {
    "E-commerce": {
        marketing: [
            "Act as an expert e-commerce marketer. My business is an {businessCategory} that sells {productServiceName}. Our main features are {productServiceDescription}. Our target audience is {targetAudience}. Generate a creative marketing slogan and a short social media post for our new product launch campaign.",
            "Create a compelling email subject line and persuasive email body to promote my {productServiceName} to my existing customer base. Focus on the unique benefits: {productServiceDescription}.",
            "Write a product description for {productServiceName} that converts browsers into buyers. Target audience: {targetAudience}. Key features: {productServiceDescription}."
        ],
        sales: [
            "Create a concise and impactful sales script for a potential customer interested in {productServiceName}. Highlight its key benefits and unique selling points based on: {productServiceDescription}.",
            "Generate a follow-up email sequence (3 emails) for customers who abandoned their cart with {productServiceName}. Make it persuasive but not pushy.",
            "Write a compelling product comparison chart showing why {productServiceName} is better than competitors. Focus on benefits for {targetAudience}."
        ],
        social: [
            "Generate five creative Instagram post ideas for my {businessCategory} business selling {productServiceName}. Target audience: {targetAudience}.",
            "Create engaging Facebook ad copy for {productServiceName} that will appeal to {targetAudience}. Include a strong call-to-action.",
            "Write 10 engaging Twitter posts to promote {productServiceName} throughout the week. Mix promotional and value-driven content."
        ],
        content: [
            "Create a blog post outline about 'How to Choose the Right {productServiceName}' targeting {targetAudience}. Include SEO-friendly headings.",
            "Generate FAQ content for {productServiceName} addressing common concerns of {targetAudience}. Base answers on: {productServiceDescription}.",
            "Write a customer success story template featuring someone who benefited from {productServiceName}. Make it relatable to {targetAudience}."
        ]
    },
    "Restaurant": {
        marketing: [
            "Act as a restaurant marketing expert. My {businessCategory} serves {productServiceName}. Our specialty is {productServiceDescription}. Our target customers are {targetAudience}. Create a mouth-watering social media campaign for our signature dish.",
            "Generate a seasonal menu promotion email for {productServiceName} that will entice {targetAudience} to visit our restaurant.",
            "Create a grand opening announcement for our restaurant featuring {productServiceName}. Target audience: {targetAudience}."
        ],
        sales: [
            "Write a script for waitstaff to upsell {productServiceName} to customers. Focus on the unique aspects: {productServiceDescription}.",
            "Create a loyalty program pitch for {targetAudience} that encourages repeat visits for {productServiceName}.",
            "Generate a catering sales proposal template for {productServiceName} targeting local businesses and events."
        ],
        social: [
            "Create 7 Instagram posts showcasing {productServiceName} throughout the week. Appeal to {targetAudience} with mouth-watering descriptions.",
            "Generate engaging Facebook posts about the story behind {productServiceName} and what makes it special: {productServiceDescription}.",
            "Write TikTok video ideas showing the preparation of {productServiceName} in an entertaining way for {targetAudience}."
        ],
        content: [
            "Create a blog post about the history and cultural significance of {productServiceName} that will interest {targetAudience}.",
            "Generate recipe variations or cooking tips related to {productServiceName} for our restaurant blog.",
            "Write a 'Meet the Chef' story highlighting their expertise in creating {productServiceName} and passion for {productServiceDescription}."
        ]
    },
    "Service-Based Business": {
        marketing: [
            "Act as a service business marketing expert. My {businessCategory} offers {productServiceName}. Our approach is {productServiceDescription}. Our ideal clients are {targetAudience}. Create a compelling value proposition and marketing message.",
            "Generate a case study template showcasing successful results from {productServiceName} for {targetAudience}.",
            "Create a referral program announcement encouraging existing clients to refer {targetAudience} for {productServiceName}."
        ],
        sales: [
            "Write a consultation sales script for {productServiceName} that builds trust with {targetAudience} and highlights our unique approach: {productServiceDescription}.",
            "Create a proposal template for {productServiceName} that clearly communicates value to {targetAudience}.",
            "Generate objection-handling responses for common concerns {targetAudience} might have about {productServiceName}."
        ],
        social: [
            "Create LinkedIn posts establishing thought leadership in {productServiceName} for {targetAudience}. Focus on insights from {productServiceDescription}.",
            "Generate educational Instagram content about {productServiceName} that provides value to {targetAudience}.",
            "Write Facebook posts sharing client success stories (anonymized) from {productServiceName} services."
        ],
        content: [
            "Create a comprehensive guide about {productServiceName} that positions us as experts for {targetAudience}.",
            "Generate a webinar outline teaching {targetAudience} about topics related to {productServiceName}.",
            "Write a white paper on industry trends affecting {targetAudience} and how {productServiceName} addresses these challenges."
        ]
    },
    "Real Estate": {
        marketing: [
            "Act as a real estate marketing expert. I specialize in {productServiceName} for {targetAudience}. My unique approach is {productServiceDescription}. Create a compelling personal brand message and marketing strategy.",
            "Generate a neighborhood spotlight email campaign featuring properties like {productServiceName} that would appeal to {targetAudience}.",
            "Create a seasonal real estate market update focusing on opportunities for {targetAudience} interested in {productServiceName}."
        ],
        sales: [
            "Write a buyer consultation script for {targetAudience} interested in {productServiceName}. Highlight our expertise in {productServiceDescription}.",
            "Create a listing presentation template that showcases our marketing approach for {productServiceName} properties.",
            "Generate follow-up email sequences for {targetAudience} who viewed {productServiceName} but haven't made an offer yet."
        ],
        social: [
            "Create Instagram posts showcasing {productServiceName} with compelling visuals and descriptions for {targetAudience}.",
            "Generate Facebook posts about the local community and lifestyle that would appeal to {targetAudience} considering {productServiceName}.",
            "Write LinkedIn articles about real estate trends affecting {targetAudience} and opportunities in {productServiceName}."
        ],
        content: [
            "Create a home buying guide specifically for {targetAudience} interested in {productServiceName}. Include local market insights.",
            "Generate a blog post about the investment potential of {productServiceName} in our market area.",
            "Write a moving checklist and local area guide for new {targetAudience} purchasing {productServiceName}."
        ]
    },
    "Consulting": {
        marketing: [
            "Act as a consulting business expert. I offer {productServiceName} consulting services. My methodology is {productServiceDescription}. My target clients are {targetAudience}. Create a thought leadership content strategy.",
            "Generate a case study outline demonstrating ROI from {productServiceName} consulting for {targetAudience}.",
            "Create a speaking engagement pitch about {productServiceName} for industry conferences where {targetAudience} attend."
        ],
        sales: [
            "Write a discovery call script for {targetAudience} interested in {productServiceName} consulting. Focus on uncovering pain points related to {productServiceDescription}.",
            "Create a consulting proposal template for {productServiceName} that clearly outlines methodology, timeline, and expected outcomes for {targetAudience}.",
            "Generate a pricing conversation script that communicates the value of {productServiceName} to {targetAudience}."
        ],
        social: [
            "Create LinkedIn thought leadership posts about {productServiceName} that provide insights valuable to {targetAudience}.",
            "Generate Twitter threads sharing quick tips about {productServiceName} that {targetAudience} can implement immediately.",
            "Write industry-specific content about {productServiceName} trends that {targetAudience} should know about."
        ],
        content: [
            "Create a comprehensive white paper on {productServiceName} best practices for {targetAudience}.",
            "Generate a webinar series outline teaching {targetAudience} about {productServiceName} fundamentals.",
            "Write a diagnostic tool or assessment that {targetAudience} can use to evaluate their current {productServiceName} situation."
        ]
    },
    "Healthcare": {
        marketing: [
            "Act as a healthcare marketing expert. Our practice offers {productServiceName} services. Our approach is {productServiceDescription}. We serve {targetAudience}. Create patient-focused marketing messages that build trust.",
            "Generate educational content about {productServiceName} that helps {targetAudience} make informed healthcare decisions.",
            "Create a patient testimonial campaign highlighting positive experiences with {productServiceName}."
        ],
        sales: [
            "Write a patient consultation script that explains {productServiceName} benefits clearly to {targetAudience} while addressing common concerns.",
            "Create an insurance verification and treatment explanation template for {productServiceName} services.",
            "Generate a follow-up communication sequence for {targetAudience} considering {productServiceName} treatment."
        ],
        social: [
            "Create educational social media posts about {productServiceName} that provide value to {targetAudience} without being promotional.",
            "Generate health awareness posts related to conditions that {productServiceName} addresses, targeting {targetAudience}.",
            "Write patient success stories (with permission) showcasing positive outcomes from {productServiceName}."
        ],
        content: [
            "Create a patient education guide about {productServiceName} that {targetAudience} can easily understand.",
            "Generate FAQ content addressing common questions {targetAudience} have about {productServiceName}.",
            "Write a blog post series about preventive care related to {productServiceName} for {targetAudience}."
        ]
    },
    "Education": {
        marketing: [
            "Act as an education marketing expert. We offer {productServiceName} educational services. Our teaching methodology is {productServiceDescription}. Our students are {targetAudience}. Create compelling enrollment messaging.",
            "Generate a success story campaign featuring {targetAudience} who achieved their goals through {productServiceName}.",
            "Create a course launch sequence for {productServiceName} that appeals to {targetAudience}."
        ],
        sales: [
            "Write an enrollment consultation script for {targetAudience} interested in {productServiceName}. Address common concerns about time, cost, and outcomes.",
            "Create a course comparison guide showing why {productServiceName} is the best choice for {targetAudience}.",
            "Generate a scholarship or payment plan presentation for {targetAudience} who need financial assistance for {productServiceName}."
        ],
        social: [
            "Create educational social media content related to {productServiceName} that provides immediate value to {targetAudience}.",
            "Generate student spotlight posts featuring {targetAudience} success stories from {productServiceName}.",
            "Write industry insights posts about career opportunities for {targetAudience} who complete {productServiceName}."
        ],
        content: [
            "Create a comprehensive career guide for {targetAudience} showing how {productServiceName} fits into their professional development.",
            "Generate a free mini-course or workshop outline that gives {targetAudience} a taste of {productServiceName}.",
            "Write a blog post about learning strategies that help {targetAudience} succeed in {productServiceName}."
        ]
    },
    "Technology": {
        marketing: [
            "Act as a tech marketing expert. Our company develops {productServiceName} technology. Our innovation is {productServiceDescription}. Our users are {targetAudience}. Create a product launch strategy.",
            "Generate a technical white paper outline explaining how {productServiceName} solves problems for {targetAudience}.",
            "Create a competitive analysis presentation showing {productServiceName} advantages for {targetAudience}."
        ],
        sales: [
            "Write a technical sales presentation for {productServiceName} that communicates complex features simply to {targetAudience}.",
            "Create a demo script highlighting {productServiceName} features most relevant to {targetAudience} pain points.",
            "Generate a ROI calculator template showing {targetAudience} the financial benefits of implementing {productServiceName}."
        ],
        social: [
            "Create LinkedIn posts about {productServiceName} innovations that would interest {targetAudience} in the tech community.",
            "Generate Twitter content sharing quick tips about {productServiceName} that {targetAudience} can implement.",
            "Write technical blog posts about {productServiceName} development insights that appeal to {targetAudience}."
        ],
        content: [
            "Create developer documentation for {productServiceName} that helps {targetAudience} integrate our solution.",
            "Generate a technical tutorial series teaching {targetAudience} how to maximize {productServiceName} benefits.",
            "Write a case study showing how {targetAudience} successfully implemented {productServiceName} to solve specific challenges."
        ]
    },
    "Fitness": {
        marketing: [
            "Act as a fitness marketing expert. I offer {productServiceName} fitness services. My training philosophy is {productServiceDescription}. My ideal clients are {targetAudience}. Create motivational marketing messages.",
            "Generate a transformation challenge campaign featuring {productServiceName} for {targetAudience}.",
            "Create a new member welcome sequence for {targetAudience} starting {productServiceName}."
        ],
        sales: [
            "Write a fitness consultation script that identifies {targetAudience} goals and shows how {productServiceName} can help them succeed.",
            "Create a membership package presentation for {productServiceName} that appeals to {targetAudience} lifestyle and budget.",
            "Generate objection-handling responses for {targetAudience} concerns about time, cost, or intimidation with {productServiceName}."
        ],
        social: [
            "Create motivational Instagram posts about {productServiceName} that inspire {targetAudience} to start their fitness journey.",
            "Generate workout tip videos featuring {productServiceName} exercises perfect for {targetAudience}.",
            "Write client transformation posts (with permission) showcasing {targetAudience} success with {productServiceName}."
        ],
        content: [
            "Create a beginner's guide to {productServiceName} specifically designed for {targetAudience}.",
            "Generate a nutrition guide that complements {productServiceName} training for {targetAudience}.",
            "Write a blog post about common fitness mistakes {targetAudience} make and how {productServiceName} helps avoid them."
        ]
    },
    "Beauty & Wellness": {
        marketing: [
            "Act as a beauty and wellness marketing expert. I offer {productServiceName} services. My approach is {productServiceDescription}. My clients are {targetAudience}. Create luxurious and appealing marketing messages.",
            "Generate a seasonal beauty campaign featuring {productServiceName} perfect for {targetAudience}.",
            "Create a self-care awareness campaign highlighting how {productServiceName} benefits {targetAudience}."
        ],
        sales: [
            "Write a consultation script for {productServiceName} that makes {targetAudience} feel comfortable and informed about the process.",
            "Create a service menu presentation that explains {productServiceName} benefits and pricing to {targetAudience}.",
            "Generate a membership or package deal pitch for regular {productServiceName} treatments for {targetAudience}."
        ],
        social: [
            "Create Instagram posts showcasing {productServiceName} results and the experience for {targetAudience}.",
            "Generate beauty tips and wellness advice related to {productServiceName} that {targetAudience} can use at home.",
            "Write client feature posts highlighting {targetAudience} experiences with {productServiceName}."
        ],
        content: [
            "Create a comprehensive guide to {productServiceName} including benefits, process, and aftercare for {targetAudience}.",
            "Generate a seasonal beauty routine blog post incorporating {productServiceName} for {targetAudience}.",
            "Write an educational piece about the science behind {productServiceName} in terms {targetAudience} can understand."
        ]
    },
    "Financial Services": {
        marketing: [
            "Act as a financial services marketing expert. I provide {productServiceName} services. My expertise is in {productServiceDescription}. I serve {targetAudience}. Create trustworthy and professional marketing messages.",
            "Generate an educational campaign about {productServiceName} that helps {targetAudience} make informed financial decisions.",
            "Create a client success story campaign showing how {productServiceName} improved financial outcomes for {targetAudience}."
        ],
        sales: [
            "Write a financial consultation script that builds trust with {targetAudience} and clearly explains {productServiceName} benefits.",
            "Create a financial planning presentation template for {productServiceName} tailored to {targetAudience} life stage and goals.",
            "Generate a fee structure explanation that helps {targetAudience} understand the value of {productServiceName}."
        ],
        social: [
            "Create LinkedIn posts about {productServiceName} strategies that provide valuable insights to {targetAudience}.",
            "Generate educational content about financial planning topics related to {productServiceName} for {targetAudience}.",
            "Write market update posts explaining how current events affect {targetAudience} and their {productServiceName} needs."
        ],
        content: [
            "Create a comprehensive financial planning guide for {targetAudience} featuring {productServiceName} strategies.",
            "Generate a retirement planning checklist specifically for {targetAudience} incorporating {productServiceName}.",
            "Write a blog post about common financial mistakes {targetAudience} make and how {productServiceName} helps avoid them."
        ]
    },
    "Legal Services": {
        marketing: [
            "Act as a legal services marketing expert. I practice {productServiceName} law. My approach is {productServiceDescription}. I serve {targetAudience}. Create professional and approachable marketing messages.",
            "Generate an educational campaign about {productServiceName} legal issues that {targetAudience} commonly face.",
            "Create a client testimonial campaign highlighting successful {productServiceName} outcomes for {targetAudience}."
        ],
        sales: [
            "Write a legal consultation script for {productServiceName} that makes {targetAudience} feel comfortable discussing sensitive legal matters.",
            "Create a legal services explanation template that clearly outlines the {productServiceName} process for {targetAudience}.",
            "Generate a fee structure presentation that helps {targetAudience} understand legal costs for {productServiceName}."
        ],
        social: [
            "Create LinkedIn posts about {productServiceName} legal trends that {targetAudience} should be aware of.",
            "Generate educational content explaining {productServiceName} legal concepts in terms {targetAudience} can understand.",
            "Write posts about legal rights and protections related to {productServiceName} for {targetAudience}."
        ],
        content: [
            "Create a legal guide for {targetAudience} explaining when they need {productServiceName} legal assistance.",
            "Generate a FAQ document addressing common {productServiceName} legal questions from {targetAudience}.",
            "Write a blog post about recent legal changes affecting {targetAudience} and their {productServiceName} needs."
        ]
    }
};

// Utility functions
function scrollToForm() {
    document.getElementById('form-section').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

function generateNew() {
    // Hide output section
    document.getElementById('output-section').style.display = 'none';
    
    // Clear form
    const form = document.getElementById('business-form');
    if (form) {
        form.reset();
    }
    
    // Scroll to form
    document.getElementById('form-section').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

function copyAllPrompts() {
    let allPrompts = '';
    
    // Get business info
    const businessInfo = document.getElementById('business-info');
    if (businessInfo) {
        allPrompts += businessInfo.textContent + '\n\n';
    }
    
    // Compile all prompts
     const categories = {
         marketing: '📈 MARKETING PROMPTS',
         sales: '💰 SALES PROMPTS', 
         social: '📱 SOCIAL MEDIA PROMPTS',
         content: '✍️ CONTENT PROMPTS'
     };
    
    Object.keys(categories).forEach(category => {
        if (generatedPrompts[category] && generatedPrompts[category].length > 0) {
            allPrompts += `${categories[category]}\n`;
            allPrompts += '='.repeat(50) + '\n\n';
            
            generatedPrompts[category].forEach((prompt, index) => {
                allPrompts += `${index + 1}. ${prompt}\n\n`;
            });
            
            allPrompts += '\n';
        }
    });
    
    allPrompts += '\n💡 TIP: Copy these prompts and use them with ChatGPT, Gemini, or any AI tool!\n';
    allPrompts += '🔄 Need different prompts? Click "Generate New Prompts" to start over.\n';
    allPrompts += '\n✨ Generated by Pixbari - Your AI Business Assistant';
    
    if (allPrompts.trim()) {
        navigator.clipboard.writeText(allPrompts).then(() => {
            showSuccessMessage('All prompts copied to clipboard!');
        }).catch(() => {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = allPrompts;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            showSuccessMessage('All prompts copied to clipboard!');
        });
    }
}

function copyCategoryPrompts(category) {
    if (generatedPrompts[category] && generatedPrompts[category].length > 0) {
        const categoryNames = {
             marketing: '📈 MARKETING PROMPTS',
             sales: '💰 SALES PROMPTS',
             social: '📱 SOCIAL MEDIA PROMPTS', 
             content: '✍️ CONTENT PROMPTS'
         };
        
        let categoryText = `${categoryNames[category]}\n`;
        categoryText += '='.repeat(50) + '\n\n';
        
        generatedPrompts[category].forEach((prompt, index) => {
            categoryText += `${index + 1}. ${prompt}\n\n`;
        });
        
        navigator.clipboard.writeText(categoryText).then(() => {
            showSuccessMessage(`${categoryNames[category].toLowerCase().replace('📈 ', '').replace('💰 ', '').replace('📱 ', '').replace('✍️ ', '')} prompts copied!`);
        }).catch(() => {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = categoryText;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            showSuccessMessage(`${categoryNames[category].toLowerCase().replace('📈 ', '').replace('💰 ', '').replace('📱 ', '').replace('✍️ ', '')} prompts copied!`);
        });
    }
}

function showSuccessMessage(message) {
    // Remove existing success message if any
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new success message
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = message;
    
    // Add to output actions
    const outputActions = document.querySelector('.output-actions');
    outputActions.appendChild(successDiv);
    
    // Show message
    setTimeout(() => {
        successDiv.classList.add('show');
    }, 100);
    
    // Hide message after 3 seconds
    setTimeout(() => {
        successDiv.classList.remove('show');
        setTimeout(() => {
            if (successDiv.parentNode) {
                successDiv.remove();
            }
        }, 300);
    }, 3000);
}

// Global variable to store generated prompts
let generatedPrompts = {
    marketing: [],
    sales: [],
    social: [],
    content: []
};

function generatePrompts(formData) {
    const { businessCategory, productServiceName, productServiceDescription, targetAudience } = formData;
    
    // Get category-specific data
    const categoryData = getCategorySpecificData(businessCategory);
    
    // Get templates for the selected category
    const categoryTemplates = promptTemplates[businessCategory];
    
    if (!categoryTemplates) {
        return "Sorry, we don't have templates for this business category yet. Please try another category.";
    }
    
    // Clear previous prompts
    generatedPrompts = {
        marketing: [],
        sales: [],
        social: [],
        content: []
    };
    
    // Display business info
    const businessInfo = document.getElementById('business-info');
    if (businessInfo) {
        businessInfo.innerHTML = `
            <strong>🏢 Business:</strong> ${productServiceName} | 
            <strong>🎯 Audience:</strong> ${targetAudience} | 
            <strong>📊 Category:</strong> ${businessCategory}
        `;
    }
    
    // Generate prompts for each category
    const categories = [
        { key: 'marketing', title: '📈 MARKETING PROMPTS', icon: '🚀' },
        { key: 'sales', title: '💰 SALES PROMPTS', icon: '🎯' },
        { key: 'social', title: '📱 SOCIAL MEDIA PROMPTS', icon: '📲' },
        { key: 'content', title: '✍️ CONTENT CREATION PROMPTS', icon: '📝' }
    ];
    
    categories.forEach((category) => {
        if (categoryTemplates[category.key]) {
            categoryTemplates[category.key].forEach((template, index) => {
                // Replace placeholders with actual data
                let prompt = template
                    .replace(/{businessCategory}/g, businessCategory)
                    .replace(/{productServiceName}/g, productServiceName)
                    .replace(/{productServiceDescription}/g, productServiceDescription)
                    .replace(/{targetAudience}/g, targetAudience);
                
                // Replace category-specific placeholders
                Object.keys(categoryData).forEach(key => {
                    const placeholder = `{${key}}`;
                    prompt = prompt.replace(new RegExp(placeholder, 'g'), categoryData[key]);
                });
                
                generatedPrompts[category.key].push(prompt);
            });
        }
    });
    
    // Display prompts in grid format
    displayPromptsInGrid();
    
    return "Prompts generated successfully!";
}

function displayPromptsInGrid() {
    const categories = {
        marketing: 'marketing-prompts',
        sales: 'sales-prompts',
        social: 'social-prompts',
        content: 'content-prompts'
    };
    
    Object.keys(categories).forEach(category => {
        const container = document.getElementById(categories[category]);
        if (!container) return;
        
        container.innerHTML = '';
        
        if (generatedPrompts[category].length === 0) {
            container.innerHTML = '<p style="color: #666; font-style: italic; text-align: center; padding: 2rem;">No prompts available for this category</p>';
            return;
        }
        
        generatedPrompts[category].forEach((prompt, index) => {
             const promptItem = document.createElement('div');
             promptItem.className = 'prompt-item';
             
             // Get prompt title based on category and index
             const promptTitle = getPromptTitle(category, index);
             
             promptItem.innerHTML = `
                 <div class="prompt-title">${promptTitle}</div>
                 <div class="prompt-text">${prompt}</div>
                 <button class="copy-prompt-btn" onclick="copyIndividualPrompt('${category}', ${index})">
                     <i class="fas fa-copy"></i> Copy
                 </button>
             `;
             container.appendChild(promptItem);
         });
    });
}

function getPromptTitle(category, index) {
    const promptTitles = {
        marketing: [
            '🎯 Target Audience Analysis',
            '📊 Market Research Strategy',
            '🚀 Product Launch Campaign',
            '💡 Brand Positioning Strategy',
            '📈 Growth Marketing Plan'
        ],
        sales: [
            '💼 Sales Pitch Development',
            '🤝 Customer Objection Handling',
            '📞 Cold Outreach Strategy',
            '💰 Pricing Strategy Optimization',
            '🎯 Lead Qualification Process'
        ],
        social: [
            '📱 Content Calendar Planning',
            '🎨 Visual Content Strategy',
            '👥 Community Engagement Plan',
            '📊 Social Media Analytics',
            '🔥 Viral Content Creation'
        ],
        content: [
            '✍️ Blog Content Strategy',
            '📧 Email Marketing Campaign',
            '🎥 Video Content Planning',
            '📚 Educational Content Series',
            '🔍 SEO Content Optimization'
        ]
    };
    
    if (promptTitles[category] && promptTitles[category][index]) {
        return promptTitles[category][index];
    }
    
    // Fallback titles if index exceeds predefined titles
    const fallbackTitles = {
        marketing: '🎯 Marketing Strategy',
        sales: '💼 Sales Strategy',
        social: '📱 Social Media Strategy',
        content: '✍️ Content Strategy'
    };
    
    return `${fallbackTitles[category]} #${index + 1}`;
}

function copyIndividualPrompt(category, index) {
    const prompt = generatedPrompts[category][index];
    if (prompt) {
        navigator.clipboard.writeText(prompt).then(() => {
            showSuccessMessage('Prompt copied to clipboard!');
        }).catch(() => {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = prompt;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            showSuccessMessage('Prompt copied to clipboard!');
        });
    }
}

// Enhanced form validation function
function validateForm(formData) {
    const errors = [];
    
    // Validate required basic fields
    const requiredFields = {
        'businessCategory': 'Business Category',
        'productServiceName': 'Product/Service Name',
        'productServiceDescription': 'Product/Service Description',
        'targetAudience': 'Target Audience'
    };
    
    Object.entries(requiredFields).forEach(([field, label]) => {
        if (!formData[field] || formData[field].trim() === '') {
            errors.push(`${label} is required`);
        }
    });
    
    // Validate category-specific fields if they are visible
    const category = formData.businessCategory;
    if (category) {
        const categoryFieldsMap = {
            'E-commerce': 'ecommerce-fields',
            'Restaurant': 'restaurant-fields',
            'Service-Based Business': 'service-fields',
            'Real Estate': 'realestate-fields',
            'Consulting': 'consulting-fields',
            'Healthcare': 'healthcare-fields',
            'Education': 'education-fields',
            'Technology': 'technology-fields',
            'Fitness': 'fitness-fields',
            'Beauty & Wellness': 'beauty-fields',
            'Financial Services': 'financial-fields',
            'Legal Services': 'legal-fields'
        };
        
        const fieldsId = categoryFieldsMap[category];
        if (fieldsId) {
            const categoryFields = document.getElementById(fieldsId);
            if (categoryFields && categoryFields.style.display !== 'none') {
                // Check for required category-specific fields
                const requiredInputs = categoryFields.querySelectorAll('input[required], select[required]');
                requiredInputs.forEach(input => {
                    if (!input.value || input.value.trim() === '') {
                        const label = categoryFields.querySelector(`label[for="${input.id}"]`);
                        const fieldName = label ? label.textContent : input.name;
                        errors.push(`${fieldName} is required for ${category} businesses`);
                    }
                });
            }
        }
    }
    
    return errors;
}

// Show validation errors
function showValidationErrors(errors) {
    // Remove existing error messages
    const existingErrors = document.querySelectorAll('.validation-error');
    existingErrors.forEach(error => error.remove());
    
    if (errors.length > 0) {
        const errorContainer = document.createElement('div');
        errorContainer.className = 'validation-error';
        errorContainer.innerHTML = `
            <div class="error-content">
                <h4>Please fix the following errors:</h4>
                <ul>
                    ${errors.map(error => `<li>${error}</li>`).join('')}
                </ul>
            </div>
        `;
        
        const form = document.getElementById('business-form');
        if (form) {
            form.insertBefore(errorContainer, form.firstChild);
        }
        
        // Scroll to error
        errorContainer.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
        
        return false;
    }
    
    return true;
}

// Form submission handler
const businessForm = document.getElementById('business-form');
if (businessForm) {
    businessForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        businessCategory: document.getElementById('business-category').value,
        productServiceName: document.getElementById('product-service-name').value,
        productServiceDescription: document.getElementById('product-service-description').value,
        targetAudience: document.getElementById('target-audience').value
    };
    
    // Validate form data
    const validationErrors = validateForm(formData);
    if (!showValidationErrors(validationErrors)) {
        return; // Stop if validation fails
    }
    
    // Show loading state
    const submitButton = document.querySelector('.submit-button');
    const buttonText = submitButton.querySelector('.button-text');
    const loadingSpinner = submitButton.querySelector('.loading-spinner');
    
    submitButton.disabled = true;
    buttonText.style.display = 'none';
    loadingSpinner.style.display = 'block';
    
    // Simulate processing time
    setTimeout(() => {
        // Generate prompts
        const result = generatePrompts(formData);
        
        // Display prompts (now handled by displayPromptsInGrid)
        // document.getElementById('generated-prompts').value = result;
        
        // Show output section with animation
        const outputSection = document.getElementById('output-section');
        outputSection.style.display = 'block';
        outputSection.classList.add('fade-in');
        
        // Scroll to output
        outputSection.scrollIntoView({ behavior: 'smooth' });
        
        // Reset button state
        submitButton.disabled = false;
        buttonText.style.display = 'block';
        loadingSpinner.style.display = 'none';
        
    }, 2000); // 2 second delay for better UX
});

// Function to show/hide category-specific fields
function toggleCategoryFields(selectedCategory) {
    // Hide all category-specific fields first
    const allCategoryFields = document.querySelectorAll('.category-fields');
    allCategoryFields.forEach(field => {
        field.style.display = 'none';
        // Clear values in hidden fields
        const inputs = field.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            if (input.type === 'checkbox' || input.type === 'radio') {
                input.checked = false;
            } else {
                input.value = '';
            }
        });
    });

    // Show fields for selected category
    if (selectedCategory) {
        const categoryFieldsMap = {
            'E-commerce': 'ecommerce-fields',
            'Restaurant': 'restaurant-fields',
            'Service-Based Business': 'service-fields',
            'Real Estate': 'realestate-fields',
            'Consulting': 'consulting-fields',
            'Healthcare': 'healthcare-fields',
            'Education': 'education-fields',
            'Technology': 'technology-fields',
            'Fitness': 'fitness-fields',
            'Beauty & Wellness': 'beauty-fields',
            'Financial Services': 'financial-fields',
            'Legal Services': 'legal-fields'
        };

        const fieldsId = categoryFieldsMap[selectedCategory];
        if (fieldsId) {
            const categoryFields = document.getElementById(fieldsId);
            if (categoryFields) {
                categoryFields.style.display = 'block';
                // Add smooth transition effect
                categoryFields.style.opacity = '0';
                setTimeout(() => {
                    categoryFields.style.opacity = '1';
                }, 50);
            }
        }
    }
}

// Function to collect category-specific data
function getCategorySpecificData(category) {
    const categoryData = {};
    
    const categoryFieldsMap = {
        'E-commerce': 'ecommerce-fields',
        'Restaurant': 'restaurant-fields',
        'Service-Based Business': 'service-fields',
        'Real Estate': 'realestate-fields',
        'Consulting': 'consulting-fields',
        'Healthcare': 'healthcare-fields',
        'Education': 'education-fields',
        'Technology': 'technology-fields',
        'Fitness': 'fitness-fields',
        'Beauty & Wellness': 'beauty-fields',
        'Financial Services': 'financial-fields',
        'Legal Services': 'legal-fields'
    };

    const fieldsId = categoryFieldsMap[category];
    if (fieldsId) {
        const categoryFields = document.getElementById(fieldsId);
        if (categoryFields && categoryFields.style.display !== 'none') {
            const inputs = categoryFields.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                if (input.value) {
                    categoryData[input.name] = input.value;
                }
            });
        }
    }
    
    return categoryData;
}

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle functionality
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (mobileMenuToggle && nav) {
        mobileMenuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            const icon = this.querySelector('i');
            if (nav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close mobile menu when clicking on nav links
        const navLinks = nav.querySelectorAll('.nav-links a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!nav.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                nav.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // Add category change listener
    const categorySelect = document.getElementById('business-category');
    categorySelect.addEventListener('change', function() {
        toggleCategoryFields(this.value);
        if (this.value) {
            setTimeout(() => {
                scrollToForm();
            }, 100);
        }
    });

    // Add some interactive effects
    const form = document.getElementById('business-form');
    if (!form) return;
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
    
    // Add pulse animation to CTA button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.classList.add('pulse');
    }

    // Add hover effects to buttons
    const buttons = document.querySelectorAll('.submit-button, .action-button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    });
}

// Add some CSS for the focused state
const style = document.createElement('style');
style.textContent = `
    .form-group.focused label {
        color: #667eea;
        transform: translateY(-2px);
        transition: all 0.3s ease;
    }
`;
document.head.appendChild(style);

// FAQ Accordion Functionality
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
            }
        });
    });
});