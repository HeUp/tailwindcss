const descBtn1 = document.getElementById('descBtn1');
const descBtn2 = document.getElementById('descBtn2');
const descBtn3 = document.getElementById('descBtn3');
const descBtn4 = document.getElementById('descBtn4');
const descBtn5 = document.getElementById('descBtn5');
const descBtn6 = document.getElementById('descBtn6');
const desc1 = document.getElementById('desc1');
const desc2 = document.getElementById('desc2');
const desc3 = document.getElementById('desc3');
const desc4 = document.getElementById('desc4');
const desc5 = document.getElementById('desc5');
const desc6 = document.getElementById('desc6');

class Carousel {
            constructor() {
                this.currentIndex = 0;
                this.slides = document.querySelectorAll('.carousel-slide');
                this.dots = document.querySelectorAll('.carousel-dot');
                this.thumbnails = document.querySelectorAll('.thumbnail');
                this.totalSlides = this.slides.length;
                
                this.init();
            }
            
            init() {
                document.getElementById('nextBtn').addEventListener('click', () => this.next());
                document.getElementById('prevBtn').addEventListener('click', () => this.prev());
                this.dots.forEach(dot => {
                    dot.addEventListener('click', (e) => {
                        this.goToSlide(parseInt(e.target.dataset.index));
                    });
                });
                this.thumbnails.forEach(thumb => {
                    thumb.addEventListener('click', (e) => {
                        this.goToSlide(parseInt(e.target.dataset.index));
                    });
                });
                this.startAutoPlay();
            }
            
            updateCarousel() {
                this.slides.forEach((slide, index) => {
                    slide.style.transform = `translateX(-${this.currentIndex * 100}%)`;
                });
                this.dots.forEach((dot, index) => {
                    dot.classList.toggle('bg-white/80', index === this.currentIndex);
                    dot.classList.toggle('bg-white/50', index !== this.currentIndex);
                    dot.classList.toggle('w-3', index !== this.currentIndex);
                    dot.classList.toggle('w-6', index === this.currentIndex);
                });
                this.thumbnails.forEach((thumb, index) => {
                    thumb.classList.toggle('border-blue-500', index === this.currentIndex);
                    thumb.classList.toggle('border-transparent', index !== this.currentIndex);
                    thumb.classList.toggle('opacity-100', index === this.currentIndex);
                    thumb.classList.toggle('opacity-70', index !== this.currentIndex);
                });
            }
            
            next() {
                this.currentIndex = (this.currentIndex + 1) % this.totalSlides;
                this.updateCarousel();
            }
            
            prev() {
                this.currentIndex = (this.currentIndex - 1 + this.totalSlides) % this.totalSlides;
                this.updateCarousel();
            }
            
            goToSlide(index) {
                this.currentIndex = index;
                this.updateCarousel();
            }
            
            startAutoPlay() {
                setInterval(() => {
                    this.next();
                }, 5000);
            }
        }
        document.addEventListener('DOMContentLoaded', () => {
            new Carousel();
        });

function visibleDescription1() {
    desc1.classList.toggle('invisDesc');
}

function visibleDescription2() {
    desc2.classList.toggle('invisDesc');
}

function visibleDescription3() {
    desc3.classList.toggle('invisDesc');
}

function visibleDescription4() {
    desc4.classList.toggle('invisDesc');
}

function visibleDescription5() {
    desc5.classList.toggle('invisDesc');
}

function visibleDescription6() {
    desc6.classList.toggle('invisDesc');
}

descBtn1.addEventListener('click', visibleDescription1);
descBtn2.addEventListener('click', visibleDescription2);
descBtn3.addEventListener('click', visibleDescription3);
descBtn4.addEventListener('click', visibleDescription4);
descBtn5.addEventListener('click', visibleDescription5);
descBtn6.addEventListener('click', visibleDescription6);