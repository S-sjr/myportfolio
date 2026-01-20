// 页面加载完成后执行的函数
document.addEventListener('DOMContentLoaded', function() {
    // 初始化导航栏滚动效果
    initNavbarScroll();
    
    // 初始化移动端菜单
    initMobileMenu();
    
    // 初始化页面滚动动画
    initScrollAnimations();
});

// 导航栏滚动效果函数
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // 向下滚动时隐藏导航栏，向上滚动时显示
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
        
        // 添加滚动时的背景透明度变化
        if (scrollTop > 50) {
            navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
        } else {
            navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
        }
    });
}

// 简化联系信息页面不需要特殊交互效果

// 页面滚动动画函数
function initScrollAnimations() {
    // 使用Intersection Observer API来检测元素是否进入视口
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // 为需要动画的元素添加观察
    const animatedElements = document.querySelectorAll('.portfolio-item, .about-content, .contact-content');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// 平滑滚动到指定元素
function smoothScrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// 图片懒加载函数（可选功能）
function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}

// 添加键盘导航支持
document.addEventListener('keydown', function(e) {
    // ESC键关闭任何打开的模态框或菜单
    if (e.key === 'Escape') {
        // 可以在这里添加关闭模态框的逻辑
    }
    
    // 空格键滚动页面（如果当前焦点不在输入框）
    if (e.key === ' ' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        window.scrollBy(0, window.innerHeight * 0.8);
    }
});

// 大图预览功能
function initImageModal() {
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const modalClose = document.getElementById('modalClose');
    const modalPrev = document.getElementById('modalPrev');
    const modalNext = document.getElementById('modalNext');
    
    // 检查必要元素是否存在
    if (!modal || !modalImage || !modalCaption || portfolioItems.length === 0) {
        return; // 如果元素不存在，直接返回
    }
    
    let currentIndex = 0;
    let images = [];
    
    // 收集所有图片信息
    portfolioItems.forEach((item, index) => {
        const img = item.querySelector('img');
        if (img) {
            images.push({
                src: img.src,
                alt: img.alt
            });
            
            // 为每个图片添加点击事件
            item.addEventListener('click', function() {
                openModal(index);
            });
        }
    });
    
    // 打开模态框
    function openModal(index) {
        currentIndex = index;
        modalImage.src = images[index].src;
        modalCaption.textContent = images[index].alt;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // 禁止背景滚动
        
        // 等待图片加载完成后检查宽高比
        modalImage.onload = function() {
            adjustImageForOrientation();
        };
        
        // 更新导航按钮状态
        updateNavButtons();
    }
    
    // 根据图片方向调整显示方式
    function adjustImageForOrientation() {
        const img = modalImage;
        const container = document.querySelector('.modal-content');
        
        // 获取图片实际尺寸
        const naturalWidth = img.naturalWidth;
        const naturalHeight = img.naturalHeight;
        
        // 计算宽高比
        const aspectRatio = naturalWidth / naturalHeight;
        
        // 判断图片方向
        if (aspectRatio < 0.8) {
            // 竖构图图片（宽高比小于0.8）
            img.style.maxWidth = 'auto';
            img.style.maxHeight = '85vh'; // 限制高度，留出空间给导航按钮
            img.style.width = 'auto';
            img.style.height = 'auto';
            img.style.objectFit = 'contain';
            
            // 调整导航按钮位置，避免遮挡竖构图图片
            const modalNavs = document.querySelectorAll('.modal-nav');
            modalNavs.forEach(nav => {
                nav.style.top = 'calc(50% - 40px)'; // 向上移动避免遮挡
            });
        } else {
            // 横构图或方形图片
            img.style.maxWidth = '90vw';
            img.style.maxHeight = '90vh';
            img.style.width = 'auto';
            img.style.height = 'auto';
            img.style.objectFit = 'contain';
            
            // 恢复导航按钮位置
            const modalNavs = document.querySelectorAll('.modal-nav');
            modalNavs.forEach(nav => {
                nav.style.top = '50%';
            });
        }
    }
    
    // 关闭模态框
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // 恢复背景滚动
    }
    
    // 显示上一张图片
    function showPrev() {
        if (currentIndex > 0) {
            currentIndex--;
            openModal(currentIndex);
        }
    }
    
    // 显示下一张图片
    function showNext() {
        if (currentIndex < images.length - 1) {
            currentIndex++;
            openModal(currentIndex);
        }
    }
    
    // 更新导航按钮状态
    function updateNavButtons() {
        modalPrev.style.display = currentIndex > 0 ? 'flex' : 'none';
        modalNext.style.display = currentIndex < images.length - 1 ? 'flex' : 'none';
    }
    
    // 事件监听器
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    if (modalPrev) {
        modalPrev.addEventListener('click', showPrev);
    }
    if (modalNext) {
        modalNext.addEventListener('click', showNext);
    }
    
    // 点击模态框背景关闭
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
    
    // 键盘导航支持
    document.addEventListener('keydown', function(e) {
        if (modal && modal.classList.contains('active')) {
            switch(e.key) {
                case 'Escape':
                    closeModal();
                    break;
                case 'ArrowLeft':
                    showPrev();
                    break;
                case 'ArrowRight':
                    showNext();
                    break;
            }
        }
    });
    
    // 阻止模态框内容点击事件冒泡
    const modalContent = modal.querySelector('.modal-content');
    if (modalContent) {
        modalContent.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
}

// 移动端菜单初始化函数
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // 更改菜单按钮图标
            if (navMenu.classList.contains('active')) {
                mobileMenuBtn.textContent = '×';
            } else {
                mobileMenuBtn.textContent = '☰';
            }
        });
        
        // 点击导航链接后关闭菜单
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    mobileMenuBtn.textContent = '☰';
                }
            });
        });
        
        // 点击页面其他地方关闭菜单
        document.addEventListener('click', function(e) {
            if (!mobileMenuBtn.contains(e.target) && !navMenu.contains(e.target)) {
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    mobileMenuBtn.textContent = '☰';
                }
            }
        });
        
        // 窗口大小改变时关闭菜单
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                navMenu.classList.remove('active');
                mobileMenuBtn.textContent = '☰';
            }
        });
    }
}

// 页面加载完成后的初始化
window.addEventListener('load', function() {
    // 确保所有资源加载完成后再执行
    console.log('Photography Portfolio website loaded successfully!');
    
    // 初始化大图预览功能
    initImageModal();
});