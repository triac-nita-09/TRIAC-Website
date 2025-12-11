import React, { useState } from 'react'

const Blogs = () => {
  const [selectedBlog, setSelectedBlog] = useState(null)
  
  // Generate 3 blogs per category (18 total)
  const generateBlogs = () => {
    const categories = ['Technology', 'AI & ML', 'Development', 'Design', 'Security', 'Cloud']
    
    const categoryBlogs = {
      'Technology': [
        {
          title: "Getting Started with Modern Web Development",
          excerpt: "Explore the latest trends and best practices in modern development, from frameworks to cutting-edge tools.",
          fullContent: "In today's rapidly evolving digital landscape, staying current with web development practices is crucial. This comprehensive guide covers everything from fundamental concepts to advanced techniques. We'll explore modern frameworks, development workflows, and industry best practices that will help you build robust, scalable applications. Whether you're just starting out or looking to enhance your skills, this guide provides valuable insights into the tools and methodologies that drive successful web development projects. Learn about component-based architecture, state management, performance optimization, and much more.",
          image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop"
        },
        {
          title: "React Performance Optimization",
          excerpt: "Optimize your React applications for better performance using advanced techniques and modern best practices.",
          fullContent: "Performance is crucial for modern web applications. In this comprehensive guide, we dive deep into React performance optimization techniques including memoization, lazy loading, code splitting, and virtual DOM optimization. Learn how to identify performance bottlenecks, use the React Profiler effectively, and implement best practices that will make your applications lightning fast. We'll cover real-world examples and provide actionable insights you can apply immediately to your projects.",
          image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop"
        },
        {
          title: "Progressive Web Apps Guide",
          excerpt: "Create responsive web applications that work seamlessly offline and provide native-like experiences.",
          fullContent: "Progressive Web Apps (PWAs) represent the future of web development, combining the best of web and mobile applications. This guide explores service workers, offline functionality, push notifications, and app-like experiences. Learn how to build PWAs that are fast, reliable, and engaging. We'll cover installation prompts, caching strategies, and how to create applications that work perfectly even without an internet connection.",
          image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop"
        }
      ],
      'AI & ML': [
        {
          title: "The Future of AI in Business",
          excerpt: "Discover how artificial intelligence is transforming industries and creating new opportunities for innovation.",
          fullContent: "Artificial intelligence is no longer a futuristic concept—it's here and transforming how businesses operate. From automating routine tasks to providing deep insights through data analysis, AI is revolutionizing every industry. This article explores practical applications of AI in business, including customer service automation, predictive analytics, personalized marketing, and operational efficiency improvements. We'll examine case studies from leading companies and discuss how you can start integrating AI into your business strategy today.",
          image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop"
        },
        {
          title: "Machine Learning Fundamentals",
          excerpt: "Understand the fundamentals of machine learning and how to apply them to real-world problems effectively.",
          fullContent: "Machine learning is transforming how we solve complex problems. This comprehensive guide covers supervised and unsupervised learning, neural networks, decision trees, and ensemble methods. Learn about feature engineering, model evaluation, and how to choose the right algorithm for your use case. We'll explore practical examples and provide hands-on tutorials that will help you build your first ML models with confidence.",
          image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop"
        },
        {
          title: "Deep Learning Applications",
          excerpt: "Explore cutting-edge deep learning techniques and their applications in computer vision and NLP.",
          fullContent: "Deep learning has revolutionized fields from computer vision to natural language processing. This article explores convolutional neural networks, recurrent architectures, transformers, and attention mechanisms. Learn about transfer learning, fine-tuning pre-trained models, and how to leverage powerful frameworks like TensorFlow and PyTorch. We'll cover real-world applications and provide insights into building production-ready deep learning systems.",
          image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop"
        }
      ],
      'Development': [
        {
          title: "Building Scalable Applications",
          excerpt: "Learn architectural patterns and strategies for creating applications that scale with your business needs.",
          fullContent: "Building applications that can handle growth is one of the most critical challenges in software development. This comprehensive guide explores architectural patterns like microservices, event-driven architecture, and serverless computing. We'll discuss database scaling strategies, caching mechanisms, load balancing, and how to design systems that remain performant under increasing load. Learn from real-world examples and discover the tools and practices that enable companies to scale from thousands to millions of users.",
          image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop"
        },
        {
          title: "Microservices Architecture",
          excerpt: "Design and implement microservices that are resilient, scalable, and easy to maintain over time.",
          fullContent: "Microservices architecture has become the de facto standard for building large-scale applications. This guide covers service decomposition, API design, inter-service communication, and distributed tracing. Learn about containers, orchestration with Kubernetes, and how to implement patterns like circuit breakers and service mesh. We'll explore the benefits and challenges of microservices and provide practical guidance for successful implementation.",
          image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop"
        },
        {
          title: "API Design Best Practices",
          excerpt: "Master the art of designing RESTful and GraphQL APIs that are intuitive, efficient, and maintainable.",
          fullContent: "Well-designed APIs are the backbone of modern applications. This comprehensive guide covers REST principles, GraphQL schema design, authentication and authorization, rate limiting, and versioning strategies. Learn how to design APIs that are developer-friendly, performant, and future-proof. We'll cover best practices for documentation, error handling, and how to build APIs that developers love to use.",
          image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop"
        }
      ],
      'Design': [
        {
          title: "UI/UX Design Principles",
          excerpt: "Master essential design principles that create engaging and intuitive user experiences for all users.",
          fullContent: "Great design is invisible—it just works. This guide explores the fundamental principles of UI/UX design, including user research, information architecture, visual hierarchy, and interaction design. We'll cover the psychology of design, color theory, typography, and how to create interfaces that are both beautiful and functional. Learn how to conduct user testing, iterate on designs, and create experiences that delight users while achieving business objectives.",
          image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop"
        },
        {
          title: "Mobile-First Design Strategy",
          excerpt: "Create responsive designs that work seamlessly across all devices and screen sizes with mobile-first approach.",
          fullContent: "Mobile-first design has become essential in today's multi-device world. This guide covers responsive design principles, touch-friendly interfaces, performance optimization for mobile networks, and progressive enhancement. Learn how to design experiences that work beautifully on smartphones while scaling up to desktop displays. We'll explore practical techniques for creating fluid layouts, optimizing images, and ensuring your designs perform well on any device.",
          image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop"
        },
        {
          title: "Accessibility in Web Design",
          excerpt: "Build inclusive web experiences that are accessible to all users, regardless of their abilities or devices.",
          fullContent: "Accessibility is not just a legal requirement—it's a moral imperative and good business practice. This comprehensive guide covers WCAG guidelines, semantic HTML, ARIA attributes, keyboard navigation, and screen reader compatibility. Learn how to design and develop websites that are usable by everyone, including people with visual, auditory, motor, and cognitive disabilities. We'll provide practical examples and testing strategies to ensure your sites are truly accessible.",
          image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop"
        }
      ],
      'Security': [
        {
          title: "Cybersecurity Best Practices",
          excerpt: "Protect your digital assets with these essential security measures and industry-standard protocols.",
          fullContent: "In an era of increasing cyber threats, security must be a top priority for every organization. This comprehensive guide covers essential cybersecurity practices including network security, application security, data encryption, and incident response planning. We'll explore common vulnerabilities, attack vectors, and how to implement defense-in-depth strategies. Learn about security frameworks, compliance requirements, and how to build a security-conscious culture within your organization.",
          image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop"
        },
        {
          title: "Zero Trust Security Model",
          excerpt: "Implement modern security architecture that never trusts and always verifies every access request.",
          fullContent: "The traditional perimeter-based security model is no longer sufficient. Zero Trust architecture assumes breach and verifies every request regardless of origin. This guide covers identity and access management, micro-segmentation, least privilege access, and continuous monitoring. Learn how to implement Zero Trust principles in your organization and protect against modern threats including insider threats, lateral movement, and advanced persistent threats.",
          image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop"
        },
        {
          title: "Application Security Testing",
          excerpt: "Identify and fix vulnerabilities in your applications before attackers can exploit them.",
          fullContent: "Secure coding practices and regular security testing are essential for protecting applications. This guide covers SAST, DAST, IAST, penetration testing, and security code reviews. Learn about common vulnerabilities like SQL injection, XSS, CSRF, and how to prevent them. We'll explore automated security testing tools, secure development lifecycle practices, and how to build security into your CI/CD pipeline from day one.",
          image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop"
        }
      ],
      'Cloud': [
        {
          title: "Cloud Computing Essentials",
          excerpt: "Navigate the cloud landscape and leverage cloud services for maximum efficiency and cost savings.",
          fullContent: "Cloud computing has transformed how we build and deploy applications. This comprehensive guide covers IaaS, PaaS, and SaaS models, cloud architecture patterns, and cost optimization strategies. Learn about AWS, Azure, and Google Cloud Platform, and how to choose the right services for your needs. We'll explore containerization, serverless computing, and how to build cloud-native applications that are resilient, scalable, and cost-effective.",
          image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop"
        },
        {
          title: "Serverless Computing Guide",
          excerpt: "Build applications without managing servers using modern serverless platforms and architectures.",
          fullContent: "Serverless computing allows developers to focus on code without managing infrastructure. This guide covers AWS Lambda, Azure Functions, Google Cloud Functions, and serverless frameworks. Learn about event-driven architectures, cold starts, monitoring, and debugging serverless applications. We'll explore use cases, cost optimization, and best practices for building production-ready serverless systems that scale automatically.",
          image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop"
        },
        {
          title: "Multi-Cloud Strategies",
          excerpt: "Learn how to leverage multiple cloud providers to avoid vendor lock-in and optimize performance.",
          fullContent: "Multi-cloud strategies provide flexibility, redundancy, and cost optimization opportunities. This guide covers cloud abstraction layers, infrastructure as code, disaster recovery across clouds, and managing complexity in multi-cloud environments. Learn about Kubernetes for cloud portability, cloud management platforms, and how to build applications that can run seamlessly across AWS, Azure, and GCP while avoiding vendor lock-in.",
          image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop"
        }
      ]
    }
    
    const blogs = []
    const startDate = new Date('2024-01-01')
    let id = 1
    
    categories.forEach((category, catIndex) => {
      categoryBlogs[category].forEach((blogData, blogIndex) => {
        const daysAgo = (catIndex * 30) + (blogIndex * 10)
        const date = new Date(startDate)
        date.setDate(date.getDate() + daysAgo)
        
        const hours = 9 + blogIndex * 3
        const minutes = blogIndex * 15
        date.setHours(hours, minutes)
        
        blogs.push({
          id: id++,
          title: blogData.title,
          excerpt: blogData.excerpt,
          fullContent: blogData.fullContent,
          date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          category: category,
          readTime: `${5 + blogIndex * 2} min read`,
          image: blogData.image,
          author: `Author ${(catIndex % 3) + 1}`
        })
      })
    })
    
    return blogs
  }

  const [blogs] = useState(generateBlogs())
  const [selectedCategory, setSelectedCategory] = useState('All')
  const categories = ['All', 'Technology', 'AI & ML', 'Development', 'Design', 'Security', 'Cloud']

  const handleCategoryClick = (category) => {
    setSelectedCategory(category)
  }

  const filteredBlogs = selectedCategory === 'All' 
    ? blogs 
    : blogs.filter(blog => blog.category === selectedCategory)

  const openModal = (blog) => {
    setSelectedBlog(blog)
    document.body.style.overflow = 'hidden'
  }

  const closeModal = () => {
    setSelectedBlog(null)
    document.body.style.overflow = 'unset'
  }

  return (
    <div className='bg-gray-950 min-h-screen pt-10 md:p-14 text-white'>
      
      {/* Header Section */}
      <div className='text-center p-1 pt-10 pb-10 relative'>
        <h2 className='text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent'>
          OUR BLOGS
        </h2>
        <div className='w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4 rounded-full'></div>
        <p className='text-gray-400 mt-4 text-lg'>Insights, tutorials, and updates from our team</p>
        <p className='text-gray-500 mt-2 text-sm'>{filteredBlogs.length} articles available</p>
      </div>

      {/* Category Filter */}
      <div className='flex flex-wrap justify-center gap-3 mb-12 px-4 relative z-10'>
        {categories.map(category => (
          <button
            key={category}
            onClick={() => handleCategoryClick(category)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/50'
                : 'bg-gray-900 text-gray-400 hover:text-white hover:bg-gray-800 border border-gray-800'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Blog Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4 md:px-8 pb-20'>
        {filteredBlogs.map((blog, index) => (
          <div
            key={blog.id}
            className='group relative'
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Glow effect */}
            <div className='absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-500'></div>
            
            {/* Card */}
            <div className='relative bg-gray-900 border border-gray-800 rounded-lg overflow-hidden hover:border-blue-500/50 transition-all duration-300 h-full flex flex-col'>
              
              {/* Image */}
              <div className='relative overflow-hidden h-48'>
                <img 
                  src={blog.image} 
                  alt={blog.title}
                  className='w-full h-full object-cover transform group-hover:scale-110 transition duration-500'
                />
                <div className='absolute top-4 left-4'>
                  <button
                    onClick={() => handleCategoryClick(blog.category)}
                    className='bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-semibold px-3 py-1 rounded-full hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 cursor-pointer'
                  >
                    {blog.category}
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className='p-6 flex flex-col flex-grow'>
                <div className='flex items-center gap-3 text-sm text-gray-400 mb-3'>
                  <span className='flex items-center gap-1'>
                    <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'></path>
                    </svg>
                    {blog.date}
                  </span>
                  <span>•</span>
                  <span>{blog.time}</span>
                </div>

                <h3 className='text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition duration-300'>
                  {blog.title}
                </h3>

                <p className='text-gray-400 text-sm leading-relaxed mb-4 flex-grow'>
                  {blog.excerpt}
                </p>

                <div className='flex items-center justify-between'>
                  <span className='text-gray-500 text-xs'>{blog.readTime}</span>
                  {/* Read More Button */}
                  <button 
                    onClick={() => openModal(blog)}
                    className='flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium text-sm group/btn'
                  >
                    <span>Read More</span>
                    <svg 
                      className='w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform duration-300' 
                      fill='none' 
                      stroke='currentColor' 
                      viewBox='0 0 24 24'
                    >
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M17 8l4 4m0 0l-4 4m4-4H3'></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedBlog && (
        <div 
          className='fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4'
          onClick={closeModal}
        >
          <div 
            className='bg-gray-900 border border-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto relative'
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className='sticky top-4 right-4 float-right bg-gray-800 hover:bg-gray-700 text-white rounded-full p-2 transition-all duration-300 z-10 hover:rotate-90'
            >
              <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M6 18L18 6M6 6l12 12'></path>
              </svg>
            </button>

            {/* Modal Content */}
            <div className='p-8'>
              {/* Category Badge */}
              <span className='inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-semibold px-4 py-1 rounded-full mb-4'>
                {selectedBlog.category}
              </span>

              {/* Title */}
              <h2 className='text-4xl font-bold text-white mb-4 leading-tight'>
                {selectedBlog.title}
              </h2>

              {/* Meta Info */}
              <div className='flex flex-wrap items-center gap-4 text-gray-400 text-sm mb-6 pb-6 border-b border-gray-800'>
                <span className='flex items-center gap-2'>
                  <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'></path>
                  </svg>
                  {selectedBlog.author}
                </span>
                <span>•</span>
                <span className='flex items-center gap-2'>
                  <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'></path>
                  </svg>
                  {selectedBlog.date} at {selectedBlog.time}
                </span>
                <span>•</span>
                <span className='flex items-center gap-2'>
                  <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'></path>
                  </svg>
                  {selectedBlog.readTime}
                </span>
              </div>

              {/* Featured Image */}
              <img 
                src={selectedBlog.image} 
                alt={selectedBlog.title}
                className='w-full h-96 object-cover rounded-lg mb-8'
              />

              {/* Full Content */}
              <div className='text-gray-300 leading-relaxed space-y-4 text-lg'>
                <p>{selectedBlog.fullContent}</p>
                <p>{selectedBlog.fullContent}</p>
                <p className='text-gray-400 italic'>This is a sample blog post. Replace this content with your actual blog article content.</p>
              </div>

              {/* Share Section */}
              <div className='mt-8 pt-8 border-t border-gray-800'>
                <h3 className='text-xl font-bold text-white mb-4'>Share this article</h3>
                <div className='flex gap-3'>
                  <button className='bg-gray-800 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition duration-300'>
                    Twitter
                  </button>
                  <button className='bg-gray-800 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300'>
                    Facebook
                  </button>
                  <button className='bg-gray-800 hover:bg-blue-800 text-white px-4 py-2 rounded-lg transition duration-300'>
                    LinkedIn
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredBlogs.length === 0 && (
        <div className='text-center py-20'>
          <div className='text-gray-500 text-6xl mb-4'>📝</div>
          <p className='text-gray-400 text-xl'>No blogs found in this category</p>
        </div>
      )}

    </div>
  )
}

export default Blogs