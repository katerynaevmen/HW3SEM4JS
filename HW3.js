
const imgObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(eve => {
        if(eve.isIntersecting) {
   eve.target.src = eve.target.dataset.src;
   observer.unobserve(eve.target)
        }

    })
    
}, {
    rootMargin: "100px"
});

const imgRef = document.querySelectorAll("img[data-src]");
imgRef.forEach(img => imgObserver.observe(img));