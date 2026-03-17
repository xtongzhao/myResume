// iOS风格个人网站交互脚本
document.addEventListener('DOMContentLoaded', function() {
    // 元素获取
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const cards = document.querySelectorAll('.card');
    const buttons = document.querySelectorAll('.button');
    const sections = document.querySelectorAll('section');

    // 移动端导航菜单切换
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const icon = this.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // 点击导航链接后关闭移动端菜单
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const icon = navToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // 卡片点击动画增强
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            // 防止在点击内部链接时触发卡片动画
            if (e.target.tagName === 'A' || e.target.closest('a')) {
                return;
            }

            // 添加点击反馈
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    // 按钮点击动画
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // 添加涟漪效果
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                top: ${y}px;
                left: ${x}px;
                pointer-events: none;
            `;

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // 滚动时高亮当前导航项
    function highlightNavOnScroll() {
        let current = '';
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    // 监听滚动事件
    window.addEventListener('scroll', highlightNavOnScroll);

    // 平滑滚动偏移（适应固定导航栏）
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 页面加载淡入效果
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);

    // 滚动弹性效果增强
    let startY = 0;
    let startScrollTop = 0;
    let isScrolling = false;

    document.addEventListener('touchstart', function(e) {
        startY = e.touches[0].clientY;
        startScrollTop = window.pageYOffset || document.documentElement.scrollTop;
        isScrolling = true;
    }, { passive: true });

    document.addEventListener('touchmove', function(e) {
        if (!isScrolling) return;

        const currentY = e.touches[0].clientY;
        const diff = startY - currentY;
        const newScrollTop = startScrollTop + diff;

        // 实现轻微弹性效果
        if (newScrollTop < 0) {
            window.scrollTo(0, newScrollTop * 0.3);
            e.preventDefault();
        } else if (newScrollTop > document.documentElement.scrollHeight - window.innerHeight) {
            const overscroll = newScrollTop - (document.documentElement.scrollHeight - window.innerHeight);
            window.scrollTo(0, startScrollTop + diff - overscroll * 0.3);
            e.preventDefault();
        }
    }, { passive: false });

    document.addEventListener('touchend', function() {
        isScrolling = false;
    }, { passive: true });

    // 添加键盘导航支持
    document.addEventListener('keydown', function(e) {
        // Tab键导航时，为焦点元素添加视觉反馈
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });

    // 初始化高亮
    highlightNavOnScroll();
});

// 添加CSS涟漪动画
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    .nav-link.active {
        color: #007AFF !important;
        font-weight: 600;
    }

    .nav-link.active::after {
        width: 100% !important;
    }

    body.keyboard-navigation :focus {
        outline: 3px solid #007AFF !important;
        outline-offset: 2px !important;
    }
`;
document.head.appendChild(style);

// 控制台欢迎信息
console.log('%c🎯 产品经理（AI方向）求职展示页', 'color: #007AFF; font-size: 18px; font-weight: bold;');
console.log('%c📱 iOS极简风格设计 · 欢迎查看源代码', 'color: #666; font-size: 14px;');
console.log('%c💼 联系方式：zhangming@example.com', 'color: #666; font-size: 14px;');