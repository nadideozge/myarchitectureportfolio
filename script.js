document.addEventListener("DOMContentLoaded", () => {
    
    // 1. TYPEWRITER EFEKTİ
    const text = "Hi, my name is Nadide Özge İmre. I'm an architecture student at Mimar Sinan Fine Art University. You can see some of my projects and furniture designs on this site.";
    const element = document.getElementById("line1");
    let i = 0;

    function type() {
        if (i < text.length) {
            element.innerText += text.charAt(i);
            i++;
            setTimeout(type, 40);
        }
    }
    type();

    // 2. PROJE VERİLERİ
    const projects = {
        project1: ["1.jpg", "2.jpg", "3.jpg"],
        project2: ["1.jpg", "2.jpg", "3.jpg"],
        project3: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg"]
    };

    const modal = document.getElementById("modal");
    const gallery = document.getElementById("modal-gallery");
    const imageViewer = document.getElementById("image-viewer");
    const viewerImg = document.getElementById("viewer-img");

    // 3. GALERİYİ AÇMA
    document.querySelectorAll(".project").forEach(p => {
        p.addEventListener("click", () => {
            const name = p.dataset.project;
            gallery.innerHTML = ""; // İçini temizle
            
            projects[name].forEach(file => {
                const img = document.createElement("img");
                img.src = `images/${name}/${file}`;
                img.classList.add("gallery-thumb");
                gallery.appendChild(img);
            });
            
            modal.classList.add("visible");
            modal.classList.remove("hidden");
        });
    });

    // 4. RESMİ BÜYÜTME (BÜYÜTEÇ)
    gallery.addEventListener("click", (e) => {
        if (e.target.classList.contains("gallery-thumb")) {
            viewerImg.src = e.target.src;
            imageViewer.classList.add("visible");
        }
    });

    // 5. KAPATMA İŞLEMLERİ
    document.getElementById("close").onclick = () => {
        modal.classList.remove("visible");
        modal.classList.add("hidden");
    };

    document.getElementById("image-close").onclick = () => {
        imageViewer.classList.remove("visible");
    };

    // Boşluğa tıklayınca kapatma
    window.onclick = (e) => {
        if (e.target === modal) modal.classList.remove("visible");
        if (e.target === imageViewer) imageViewer.classList.remove("visible");
    };
});
const modeToggle = document.getElementById("mode-toggle");

modeToggle.addEventListener("click", () => {
    document.body.classList.toggle("blueprint-mode");
    
    if (document.body.classList.contains("blueprint-mode")) {
        modeToggle.innerText = "BLUEPRINT MODE: ON";
    } else {
        modeToggle.innerText = "BLUEPRINT MODE: OFF";
    }
});
