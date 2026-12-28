document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    const nav = header?.querySelector('nav');

    if (!header || !nav) return;

    if (!nav.id) {
        nav.id = 'primary-nav';
    }

    // 1. 햄버거 버튼 동적 생성 및 헤더 연결
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'gnb-toggle';
    toggleBtn.setAttribute('aria-label', '메뉴 열기');
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-controls', nav.id);
    toggleBtn.innerHTML = '<span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span>';

    header.appendChild(toggleBtn);

    // 2. 열기 / 닫기 / 토글 함수
    const openMenu = () => {
        nav.classList.add('is-open');
        toggleBtn.setAttribute('aria-expanded', 'true');
        toggleBtn.setAttribute('aria-label', '메뉴 닫기');
    };

    const closeMenu = (restoreFocus = false) => {
        if (!nav.classList.contains('is-open')) return;
        nav.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.setAttribute('aria-label', '메뉴 열기');
        if (restoreFocus) {
            toggleBtn.focus();
        }
    };

    // 3. 버튼 클릭 토글
    toggleBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        const isOpen = nav.classList.contains('is-open');
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // 4. 메뉴 링크 클릭 시 패널 닫기
    nav.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
            closeMenu();
        }
    });

    // 5. 패널 및 버튼 바깥 영역 클릭 시 닫기
    document.addEventListener('click', (event) => {
        if (!nav.classList.contains('is-open')) return;
        if (!nav.contains(event.target) && !toggleBtn.contains(event.target)) {
            closeMenu();
        }
    });

    // 6. ESC 키 입력 시 닫기 (포커스 버튼으로 복귀)
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeMenu(true);
        }
    });

    // 7. 태블릿 이상(768px~)으로 화면 확장 시 열린 상태 자동 정리
    const tabletQuery = window.matchMedia('(min-width: 768px)');
    tabletQuery.addEventListener('change', (event) => {
        if (event.matches) {
            closeMenu();
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const homeSection = document.querySelector('#home');
    if (!homeSection) return;

    const slides = Array.from(homeSection.querySelectorAll('ul li'));
    const dots = Array.from(homeSection.querySelectorAll('ol button'));

    if (slides.length === 0 || slides.length !== dots.length) return;

    const AUTOPLAY_DELAY = 5000;
    let currentIndex = slides.findIndex((slide) => slide.classList.contains('is-active'));
    if (currentIndex < 0) currentIndex = 0;

    let timerId = null;
    let isPaused = false;

    const goToSlide = (targetIndex) => {
        const nextIndex = (targetIndex + slides.length) % slides.length;

        slides.forEach((slide, index) => {
            const isActive = index === nextIndex;
            slide.classList.toggle('is-active', isActive);
            slide.setAttribute('aria-hidden', String(!isActive));

            const link = slide.querySelector('a');
            if (link) {
                link.tabIndex = isActive ? 0 : -1;
            }

            dots[index].setAttribute('aria-pressed', String(isActive));
        });

        currentIndex = nextIndex;
    };

    const stopAutoplay = () => {
        if (timerId !== null) {
            clearInterval(timerId);
            timerId = null;
        }
    };

    const startAutoplay = () => {
        stopAutoplay();
        if (isPaused || document.hidden) return;

        timerId = setInterval(() => {
            goToSlide(currentIndex + 1);
        }, AUTOPLAY_DELAY);
    };

    // 하단 점 버튼 클릭 시 해당 슬라이드로 이동 & 타이머 재시작
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            if (index !== currentIndex) {
                goToSlide(index);
            }
            startAutoplay();
        });
    });

    // 마우스 호버 및 키보드 포커스 시 자동 넘김 일시 정지
    homeSection.addEventListener('mouseenter', () => {
        isPaused = true;
        stopAutoplay();
    });

    homeSection.addEventListener('mouseleave', () => {
        isPaused = false;
        startAutoplay();
    });

    homeSection.addEventListener('focusin', () => {
        isPaused = true;
        stopAutoplay();
    });

    homeSection.addEventListener('focusout', (event) => {
        if (!homeSection.contains(event.relatedTarget)) {
            isPaused = false;
            startAutoplay();
        }
    });

    // 다른 탭 이동 시 타이머 꼬임 방지
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stopAutoplay();
        } else {
            startAutoplay();
        }
    });

    goToSlide(currentIndex);
    startAutoplay();
});

document.addEventListener('DOMContentLoaded', () => {
  const section = document.querySelector('#testimonials');
  if (!section) return;

  const figure = section.querySelector('figure');
  const quoteEl = figure ? figure.querySelector('blockquote p') : null;
  const nameEl = figure ? figure.querySelector('figcaption strong') : null;
  const roleEl = figure ? figure.querySelector('figcaption span') : null;
  const avatarButtons = Array.from(section.querySelectorAll('ul button'));
  const arrowButtons = Array.from(section.children).filter((el) => el.tagName === 'BUTTON');
  const prevBtn = arrowButtons[0];
  const nextBtn = arrowButtons[1];

  if (!figure || !quoteEl || !nameEl || !roleEl || avatarButtons.length === 0) return;

  // 5명분 추천사 데이터 (3번째: 기존 JANE GALADRIEL 데이터 유지)
  const testimonialsData = [
    {
      quote:
        'Working with tajam completely transformed our digital presence from the ground up. Their team took the time to understand our brand identity and delivered a clean, intuitive website ahead of schedule. Every interaction feels thoughtful, fast, and effortless. Thanks to their strategic guidance and attention to detail, our customer engagement has grown steadily since launch.',
      name: 'ARIANNA VOSS',
      role: 'PRODUCT LEAD AT LUMINA'
    },
    {
      quote:
        'Rarely do you find a creative agency that balances striking visual design with rock-solid technical execution. From early wireframes to final deployment, their communication remained transparent and collaborative. They solved complex usability challenges with remarkable elegance and helped elevate our web and mobile experience far beyond what we had originally imagined.',
      name: 'MARCUS CHEN',
      role: 'CREATIVE DIRECTOR AT VECTRA'
    },
    {
      quote:
        "This is Photoshop's version of Lorem Ipsum. Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum auctor, nisi elit consequat ipsum, nec sagittis sem nibh id elit. Duis sed odio sit amet nibh vulputate cursus a sit amet mauris. Morbi accumsan ipsum velit. Nam nec tellus a odio tincidunt auctor a ornare odio. Sed non mauris vitae erat consequat auctor eu in elit.",
      name: 'JANE GALADRIEL',
      role: 'CEO TENGKUREP'
    },
    {
      quote:
        'Partnering with the tajam crew gave our rebranding campaign the creative momentum it desperately needed. Their designers crafted a cohesive visual language that resonates deeply with our global audience, while their engineers ensured flawless responsiveness across every device. We could not be happier with both the smooth process and the measurable business results.',
      name: 'SOPHIE LAURENT',
      role: 'HEAD OF MARKETING AT AURA'
    },
    {
      quote:
        'From the very first discovery workshop, tajam felt less like an outside vendor and more like an extension of our own product team. They challenged our assumptions constructively, refined every core user flow, and built a fast, scalable platform that our customers genuinely enjoy using every single day. I would highly recommend their team to any growing brand.',
      name: 'DANIEL PARK',
      role: 'FOUNDER OF STUDIO K'
    }
  ];

  // 초기 활성 인덱스 확인 (HTML에서 aria-pressed="true"인 버튼 기준, 기본값 2)
  let currentIndex = avatarButtons.findIndex(
    (btn) => btn.getAttribute('aria-pressed') === 'true'
  );
  if (currentIndex < 0 || currentIndex >= testimonialsData.length) {
    currentIndex = 2;
  }

  let fadeTimer = null;

  // 스크린리더 접근성 보강 (후기 변경 시 안내 및 각 프로필 버튼 라벨 동기화)
  figure.setAttribute('aria-live', 'polite');
  avatarButtons.forEach((btn, idx) => {
    if (testimonialsData[idx]) {
      btn.setAttribute('aria-label', `${testimonialsData[idx].name} 후기 보기`);
    }
  });

  // 추천사 전환 함수
  const updateTestimonial = (targetIndex) => {
    const total = testimonialsData.length;
    const nextIndex = (targetIndex + total) % total;

    if (nextIndex === currentIndex) return;
    currentIndex = nextIndex;

    // 1. 프로필 버튼 활성화 상태 즉시 전환 (CSS에서 45px <-> 70px 부드럽게 전환됨)
    avatarButtons.forEach((btn, idx) => {
      btn.setAttribute('aria-pressed', String(idx === currentIndex));
    });

    // 2. 기존 타이머 취소 후 페이드 아웃 -> 내용 교체 -> 페이드 인 (연속 클릭 꼬임 방지)
    clearTimeout(fadeTimer);
    figure.classList.add('is-changing');

    fadeTimer = setTimeout(() => {
      const { quote, name, role } = testimonialsData[currentIndex];
      quoteEl.textContent = quote;
      nameEl.textContent = name;
      roleEl.textContent = role;
      figure.classList.remove('is-changing');
    }, 200);
  };

  // 프로필 사진 클릭 시 해당 추천사로 이동
  avatarButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      updateTestimonial(idx);
    });
  });

  // 좌·우 화살표 버튼 클릭 시 이전/다음 순환 이동
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      updateTestimonial(currentIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      updateTestimonial(currentIndex + 1);
    });
  }
});
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.querySelector('#contact form');
  if (!contactForm) return;

  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const defaultBtnText = submitBtn ? submitBtn.textContent : 'SUBMIT';

  // 상태 안내 문구용 요소 생성 (평소에는 빈 상태로 숨김)
  const statusEl = document.createElement('p');
  statusEl.className = 'form-status';
  statusEl.setAttribute('role', 'status');
  statusEl.setAttribute('aria-live', 'polite');
  contactForm.appendChild(statusEl);

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // 이전 상태 초기화 및 중복 전송 방지
    statusEl.textContent = '';
    statusEl.classList.remove('is-success', 'is-error');

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'SENDING...';
    }

    try {
      const response = await fetch(contactForm.action, {
        method: contactForm.method || 'POST',
        body: new FormData(contactForm),
        headers: {
          Accept: 'application/json'
        }
      });

      if (response.ok) {
        statusEl.textContent = 'Thank you! Your message has been sent successfully.';
        statusEl.classList.add('is-success');
        contactForm.reset();
      } else {
        const data = await response.json().catch(() => null);
        const errorMsg =
          data && Array.isArray(data.errors)
            ? data.errors.map((err) => err.message).join(', ')
            : '전송 중 오류가 발생했습니다. 입력 내용을 확인 후 다시 시도해 주세요.';

        statusEl.textContent = errorMsg;
        statusEl.classList.add('is-error');
      }
    } catch (error) {
      statusEl.textContent = '네트워크 연결이 원활하지 않습니다. 잠시 후 다시 시도해 주세요.';
      statusEl.classList.add('is-error');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultBtnText;
      }
    }
  });
});