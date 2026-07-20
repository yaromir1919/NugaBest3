/* script.js - NUGA BEST CMS Global Synchronization Engine */
var dbRef = null;
var globalniPodaci = {};

function inicijalizirajWebSustav() {
    if (typeof firebase !== 'undefined') {
        var firebaseConfig = {
            apiKey: "AIzaSyBjOhZxRoGF5tTIvb8Ww2lAL7dM_7S6pxg",
            authDomain: "nugabest180774.firebaseapp.com",
            projectId: "nugabest180774",
            storageBucket: "nugabest180774.firebasestorage.app",
            messagingSenderId: "375116917831",
            appId: "1:375116917831:web:ef77af17e5ea8828f99562",
            databaseURL: "https://nugabest180774-default-rtdb.firebaseio.com/"
        };
        if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
        dbRef = firebase.database().ref('nugabest_data');
        
        dbRef.on('value', function(snapshot) {
            var val = snapshot.val();
            if (val) {
                globalniPodaci = val;
                osvjeziSadrzajNaWebu();
                osvjeziAdminPanelu();
            }
        });
    }
}

// Global Content Renderer for All Public Web Pages
function osvjeziSadrzajNaWebu() {
    if (globalniPodaci.p_boja) {
        document.documentElement.style.setProperty('--primary-color', globalniPodaci.p_boja);
    }
    if (globalniPodaci.bg_boja) {
        document.documentElement.style.setProperty('--bg-color', globalniPodaci.bg_boja);
    }

    var hTitle = document.getElementById('hero-naslov');
    if (hTitle && globalniPodaci.hero_title) hTitle.innerText = globalniPodaci.hero_title;

    var hSub = document.getElementById('hero-podnaslov');
    if (hSub && globalniPodaci.hero_subtitle) hSub.innerText = globalniPodaci.hero_subtitle;

    var plist = document.getElementById('web-katalog-lista');
    if (plist) {
        plist.innerHTML = '';
        var filter = plist.getAttribute('data-filter');
        var items = filter === 'keramika' ? (globalniPodaci.keramika || []) : (globalniPodaci.proizvodi || []);
        items.forEach(function(p) {
            plist.innerHTML += `
                <div class="card">
                    <img src="${p.slika}" loading="lazy" alt="${p.naziv}">
                    <h3>${p.naziv}</h3>
                    <p>${p.opis}</p>
                    ${p.cijena ? `<div style="font-weight:bold; color:var(--primary-color); margin-top:5px;">${p.cijena}</div>` : ''}
                    <a href="kontakt.html" class="btn" style="padding:4px 12px; font-size:12px; margin-top:10px; display:inline-block;">Kontakt</a>
                </div>`;
        });
    }

    var alist = document.getElementById('web-akcije-lista');
    if (alist) {
        alist.innerHTML = '';
        var akcije = globalniPodaci.akcije || [];
        akcije.forEach(function(a) {
            alist.innerHTML += `
                <div class="card">
                    <img src="${a.slika}" loading="lazy" alt="${a.naziv}">
                    <h3>${a.naziv}</h3>
                    <p>${a.opis}</p>
                    ${a.popust ? `<div style="color:#ef4444; font-weight:bold; margin-top:5px;">Popust: ${a.popust}</div>` : ''}
                </div>`;
        });
    }

    var olist = document.getElementById('web-obavijesti-lista');
    if (olist) {
        olist.innerHTML = '';
        var obavijesti = globalniPodaci.obavijesti || [];
        obavijesti.forEach(function(o) {
            olist.innerHTML += `
                <div class="card">
                    <h3>${o.naziv}</h3>
                    <p>${o.opis}</p>
                </div>`;
        });
    }

    var onamaEl = document.getElementById('web-onama-tekst');
    if (onamaEl && globalniPodaci.onama_tekst) {
        onamaEl.innerText = globalniPodaci.onama_tekst;
    }

    var adresaEl = document.getElementById('txt-kontakt-adresa');
    if (adresaEl && globalniPodaci.c_adresa) adresaEl.innerText = globalniPodaci.c_adresa;

    var telefonEl = document.getElementById('txt-kontakt-telefon');
    if (telefonEl && globalniPodaci.c_telefon) telefonEl.innerText = globalniPodaci.c_telefon;

    var vrijemeEl = document.getElementById('txt-kontakt-vrijeme');
    if (vrijemeEl && globalniPodaci.c_vrijeme) vrijemeEl.innerText = globalniPodaci.c_vrijeme;
}

// Populate Admin Dashboard Forms with Database Values
function osvjeziAdminPanelu() {
    puniSekcijuAdmina('admin-proizvodi-lista', 'proizvodi');
    puniSekcijuAdmina('admin-keramika-lista', 'keramika');
    puniSekcijuAdmina('admin-akcije-lista', 'akcije');
    puniSekcijuAdmina('admin-obavijesti-lista', 'obavijesti');

    if (globalniPodaci.hero_title && document.getElementById('hero-title-input')) {
        document.getElementById('hero-title-input').value = globalniPodaci.hero_title;
    }
    if (globalniPodaci.hero_subtitle && document.getElementById('hero-subtitle-input')) {
        document.getElementById('hero-subtitle-input').value = globalniPodaci.hero_subtitle;
    }
    if (globalniPodaci.onama_tekst && document.getElementById('onama-tekst')) {
        document.getElementById('onama-tekst').value = globalniPodaci.onama_tekst;
    }
    if (globalniPodaci.c_adresa && document.getElementById('c-adresa')) {
        document.getElementById('c-adresa').value = globalniPodaci.c_adresa;
    }
    if (globalniPodaci.c_telefon && document.getElementById('c-telefon')) {
        document.getElementById('c-telefon').value = globalniPodaci.c_telefon;
    }
    if (globalniPodaci.c_vrijeme && document.getElementById('c-vrijeme')) {
        document.getElementById('c-vrijeme').value = globalniPodaci.c_vrijeme;
    }
    if (globalniPodaci.p_boja && document.getElementById('pal-primarna')) {
        document.getElementById('pal-primarna').value = globalniPodaci.p_boja;
    }
    if (globalniPodaci.bg_boja && document.getElementById('pal-pozadina')) {
        document.getElementById('pal-pozadina').value = globalniPodaci.bg_boja;
    }
}

function puniSekcijuAdmina(elementId, kategorija) {
    var container = document.getElementById(elementId);
    if (!container) return;
    container.innerHTML = '';
    
    var lista = globalniPodaci[kategorija] || [];
    if (lista.length === 0) {
        container.innerHTML = '<p style="color:#64748b; font-size:13px;">Nema stavki u ovoj kategoriji.</p>';
        return;
    }

    lista.forEach(function(item, index) {
        container.innerHTML += `
            <div class="admin-item-card">
                ${item.slika ? `<img src="${item.slika}" alt="preview">` : ''}
                <div class="admin-item-info">
                    <strong>${item.naziv || 'Bez naziva'}</strong>
                    <p style="font-size:12px; color:#64748b; margin:0;">${item.opis || ''}</p>
                </div>
                <button onclick="obrisiElement('${kategorija}', ${index})" class="btn-delete">Ukloni</button>
            </div>`;
    });
}

function obrisiElement(kategorija, index) {
    if (!globalniPodaci[kategorija]) return;
    if (confirm("Jeste li sigurni da želite obrisati ovu stavku?")) {
        globalniPodaci[kategorija].splice(index, 1);
        if (dbRef) {
            dbRef.child(kategorija).set(globalniPodaci[kategorija], function(err) {
                if (!err) {
                    alert("Stavka obrisana!");
                } else {
                    alert("Greška: " + err.message);
                }
            });
        }
    }
}

function inicijalizirajDragAndDrop() {
    veziZoneZaUpload('drop-zone-p', 'p-file', 'p-preview', 'p-img');
    veziZoneZaUpload('drop-zone-k', 'k-file', 'k-preview', 'k-img');
    veziZoneZaUpload('drop-zone-a', 'a-file', 'a-preview', 'a-img');
}

function veziZoneZaUpload(zoneId, fileInputId, previewImgId, hiddenInputId) {
    var zone = document.getElementById(zoneId);
    var fileInput = document.getElementById(fileInputId);
    var preview = document.getElementById(previewImgId);
    var hiddenInput = document.getElementById(hiddenInputId);

    if (!zone || !fileInput) return;

    zone.addEventListener('click', function() { fileInput.click(); });

    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(function(evtName) {
        zone.addEventListener(evtName, function(e) { e.preventDefault(); e.stopPropagation(); }, false);
    });

    zone.addEventListener('drop', function(e) {
        var files = e.dataTransfer.files;
        if (files.length > 0) obradiDatoteku(files[0], preview, hiddenInput);
    });

    fileInput.addEventListener('change', function() {
        if (fileInput.files.length > 0) obradiDatoteku(fileInput.files[0], preview, hiddenInput);
    });
}

function obradiDatoteku(file, previewEl, hiddenInputEl) {
    var reader = new FileReader();
    reader.onload = function(e) {
        if (previewEl) {
            previewEl.src = e.target.result;
            previewEl.style.display = 'block';
        }
        if (hiddenInputEl) hiddenInputEl.value = e.target.result;
    };
    reader.readAsDataURL(file);
}

function prikaziAdminTab(tabId, btn) {
    document.querySelectorAll('.admin-tab-content').forEach(function(el) { el.classList.remove('active'); });
    document.querySelectorAll('.admin-nav-btn').forEach(function(el) { el.classList.remove('active'); });
    
    var target = document.getElementById(tabId);
    if (target) target.classList.add('active');
    if (btn) btn.classList.add('active');
}

function provjeriLozinkuZaAdmin() {
    var pwd = document.getElementById('pass-field').value;
    if (pwd === "180774" || pwd === "nuga123" || pwd === "admin") {
        document.getElementById('login-block').style.display = 'none';
        document.getElementById('dashboard-block').style.display = 'flex';
        osvjeziAdminPanelu();
    } else {
        alert("Neispravna lozinka!");
    }
}

function dodajProizvod() {
    var lista = globalniPodaci.proizvodi || [];
    lista.push({
        naziv: document.getElementById('p-name').value,
        opis: document.getElementById('p-desc').value,
        cijena: document.getElementById('p-price').value,
        slika: document.getElementById('p-img').value || 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=400'
    });
    dbRef.child('proizvodi').set(lista, function() { 
        alert('Proizvod spremljen i objavljen!'); 
        document.getElementById('p-name').value = '';
        document.getElementById('p-desc').value = '';
        document.getElementById('p-price').value = '';
        document.getElementById('p-img').value = '';
    });
}

function dodajKeramiku() {
    var lista = globalniPodaci.keramika || [];
    lista.push({
        naziv: document.getElementById('k-name').value,
        opis: document.getElementById('k-desc').value,
        slika: document.getElementById('k-img').value || 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=400'
    });
    dbRef.child('keramika').set(lista, function() { 
        alert('Keramika spremljena i objavljena!'); 
        document.getElementById('k-name').value = '';
        document.getElementById('k-desc').value = '';
        document.getElementById('k-img').value = '';
    });
}

function dodajAkciju() {
    var lista = globalniPodaci.akcije || [];
    lista.push({
        naziv: document.getElementById('a-name').value,
        opis: document.getElementById('a-desc').value,
        popust: document.getElementById('a-disc').value,
        slika: document.getElementById('a-img').value || 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=400'
    });
    dbRef.child('akcije').set(lista, function() { 
        alert('Akcija spremljena i objavljena!'); 
        document.getElementById('a-name').value = '';
        document.getElementById('a-desc').value = '';
        document.getElementById('a-disc').value = '';
        document.getElementById('a-img').value = '';
    });
}

function dodajObavijest() {
    var lista = globalniPodaci.obavijesti || [];
    lista.push({
        naziv: document.getElementById('o-name').value,
        opis: document.getElementById('o-desc').value
    });
    dbRef.child('obavijesti').set(lista, function() { 
        alert('Obavijest objavljena!'); 
        document.getElementById('o-name').value = '';
        document.getElementById('o-desc').value = '';
    });
}

function spremiPocetnu() {
    dbRef.update({
        hero_title: document.getElementById('hero-title-input').value,
        hero_subtitle: document.getElementById('hero-subtitle-input').value
    }, function() { alert('Početna stranica je globalno spremljena!'); });
}

function spremiONama() {
    dbRef.update({
        onama_tekst: document.getElementById('onama-tekst').value
    }, function() { alert('Stranica "O nama" je globalno spremljena!'); });
}

function spremiKontakt() {
    dbRef.update({
        c_adresa: document.getElementById('c-adresa').value,
        c_telefon: document.getElementById('c-telefon').value,
        c_vrijeme: document.getElementById('c-vrijeme').value
    }, function() { alert('Kontakt podaci su globalno spremljeni!'); });
}

function spremiBoje() {
    dbRef.update({
        p_boja: document.getElementById('pal-primarna').value,
        bg_boja: document.getElementById('pal-pozadina').value
    }, function() { alert('Boje stranice su globalno spremljene!'); });
}