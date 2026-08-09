// Structured Menu & Localization Data
const menuData = [
    { name: 'Espresso 9gr', description: 'HOUSE BLEND (100% arabika)', price: '1.40€', category: 'кофе' },
    { name: 'Dupli espresso 18gr', description: 'HOUSE BLEND (100% arabika)', price: '2.50€', category: 'кофе' },
    { name: 'Amerikano 140ml', description: 'dupli espreso', price: '2.50€', category: 'кофе' },
    { name: 'Machiatto 70ml', description: null, price: '1.60€', category: 'кофе' },
    { name: 'Cortado 100ml', description: null, price: '1.80€', category: 'кофе' },
    { name: 'Cappuccino 140ml', description: null, price: '2.30€', category: 'кофе' },
    { name: 'Latte 220ml', description: null, price: '2.40€', category: 'кофе' },
    { name: 'Flat white 140ml', description: null, price: '3.50€', category: 'кофе' },
    { name: 'Espresso 10gr', description: 'SINGLE ORIGIN (Colombia/Kenya)', price: '2.00€', category: 'кофе' },
    { name: 'Dupli espresso 21gr', description: 'SINGLE ORIGIN (Colombia/Kenya)', price: '3.00€', category: 'кофе' },
    { name: 'Macchiato 80ml', description: 'SINGLE ORIGIN (Colombia/Kenya)', price: '2.20€', category: 'кофе' },
    { name: 'Cortado 100ml', description: 'SINGLE ORIGIN (Colombia/Kenya)', price: '2.40€', category: 'кофе' },
    { name: 'Cappuccino 140ml', description: 'SINGLE ORIGIN (Colombia/Kenya)', price: '2.60€', category: 'кофе' },
    { name: 'Latte 22ml', description: 'SINGLE ORIGIN (Colombia/Kenya)', price: '2.80€', category: 'кофе' },
    { name: 'Flat White 140ml', description: 'SINGLE ORIGIN (Colombia/Kenya)', price: '4.00€', category: 'кофе' },

    { name: 'Latte vanilla 220ml', description: null, price: '3.00€', category: 'кофе со вкусами' },
    { name: 'Salted caramel latte 220ml', description: null, price: '3.00€', category: 'кофе со вкусами' },
    { name: 'Pumpkin spiced latte 220ml', description: null, price: '3.00€', category: 'кофе со вкусами' },
    { name: 'Matcha latte 220ml', description: null, price: '3.60€', category: 'кофе со вкусами' },
    { name: 'Iced latte vanilla 350ml', description: null, price: '3.30€', category: 'кофе со вкусами' },
    { name: 'Iced caramel latte 350ml', description: null, price: '3.30€', category: 'кофе со вкусами' },
    { name: 'Iced matcha latte 350ml', description: null, price: '3.30€', category: 'кофе со вкусами' },
    { name: 'Espresso tonic 350ml', description: 'double espresso', price: '4.50€', category: 'кофе со вкусами' },
    { name: 'Iced Latte 350ml', description: null, price: '2.80€', category: 'кофе со вкусами' },
    { name: 'Iced americano 300ml', description: null, price: '2.60€', category: 'кофе со вкусами' },
    { name: 'Bumble 350ml', description: 'Cijeđena narandža, espresso, sirup od lavande', price: '4.50€', category: 'кофе со вкусами' },

    { name: 'Cold brew 220ml', description: null, price: '3.80€', category: 'кофе фильтр' },
    { name: 'Hario V60 300ml', description: 'ask for the beans', price: '5.00€', category: 'кофе фильтр' },
    { name: 'Cold brew + tonic 350ml', description: null, price: '6.00€', category: 'кофе фильтр' },
    { name: 'NITRO COLD BREW 220mlml', description: null, price: '4.50€', category: 'кофе фильтр' },

    { name: 'Zeleni čaj sa jasminom 280ml', description: null, price: '2.80€', category: 'чай' },
    { name: 'Aloe vera 280ml', description: null, price: '2.80€', category: 'чай' },
    { name: 'Brusnica i borovnica 280ml', description: null, price: '2.80€', category: 'чай' },
    { name: 'Mango 280ml', description: null, price: '2.80€', category: 'чай' },
    { name: 'Kamilica 250ml', description: null, price: '2.80€', category: 'чай' },
    { name: 'Limun i đumbir 280ml', description: null, price: '2.80€', category: 'чай' },
    { name: 'Earl Gray Bergamot 280ml', description: null, price: '2.80€', category: 'чай' },

    { name: 'Limunada 350ml', description: 'CIJEĐENI SOKOVI', price: '2.20€', category: 'безалкогольные напитки' },
    { name: 'Cijeđena narandža 200ml', description: 'CIJEĐENI SOKOVI', price: '2.80€', category: 'безалкогольные напитки' },
    { name: 'Narandza/Limun/Djumbir 200ml', description: 'CIJEĐENI SOKOVI', price: '3.40€', category: 'безалкогольные напитки' },
    { name: 'Grejpfrut/Narandza 200ml', description: 'CIJEĐENI SOKOVI', price: '3.40€', category: 'безалкогольные напитки' },
    { name: 'Cvekla/Sargarepa/Jabuka', description: 'CIJEĐENI SOKOVI', price: '3.40€', category: 'безалкогольные напитки' },
    { name: 'Celer, limeta, jabuka 200ml', description: 'CIJEĐENI SOKOVI', price: '3.40€', category: 'безалкогольные напитки' },
    { name: 'Ledeni čaj malina 350ml', description: 'LEDENI ČAJ', price: '2.80€', category: 'безалкогольные напитки' },
    { name: 'Ledeni čaj lavanda & soda 350ml', description: 'LEDENI ČAJ', price: '3.20€', category: 'безалкогольные напитки' },
    { name: 'Ledeni čaj Jagoda & Soda 350ml', description: 'jagoda puree, soda voda, supasawa', price: '3.20€', category: 'безалкогольные напитки' },
    { name: 'Ledeni čaj Mango & Soya 350ml', description: 'mango puree, sojino mlijeko, supasawa', price: '3.20€', category: 'безалкогольные напитки' },
    { name: 'Kisela voda 0.25l', description: 'VODE', price: '1.60€', category: 'безалкогольные напитки' },
    { name: 'Suza 0.25l', description: 'VODE', price: '1.60€', category: 'безалкогольные напитки' },
    { name: 'Crna čokolada 250ml', description: 'TOPLA ČOKOLADA', price: '2.80€', category: 'безалкогольные напитки' },

    { name: 'Mamut Pilsner pivo 330ml', description: 'ALKOHOLNI NAPICI', price: '3.60€', category: 'алкоголь' },
    { name: 'Jelički Dukat Šljiva 40ml', description: 'ALKOHOLNI NAPICI', price: '4.50€', category: 'алкоголь' },
    { name: 'Prosseco 200ml', description: 'ALKOHOLNI NAPICI', price: '4.50€', category: 'алкоголь' },
    { name: 'Gin & Tonic 350ml', description: 'ALKOHOLNI NAPICI', price: '5.50€', category: 'алкоголь' },
    { name: 'Espresso Martini 200ml', description: 'rum, salted caramel syrup, espresso, kahlua', price: '7.50€', category: 'алкоголь' },

    { name: 'Mionetto Prosecco DOC Treviso Brut 0.15l', description: null, price: '3.80€', category: 'вино' },

    { name: 'Sojino mlijeko', description: null, price: '0.60€', category: 'добавки' },
    { name: 'Ovseno mlijeko', description: null, price: '0.60€', category: 'добавки' },
    { name: 'Bademovo mlijeko', description: null, price: '0.80€', category: 'добавки' },
    { name: 'Ekstra shot espresso 250gr', description: null, price: '1.00€', category: 'добавки' },

    { name: 'Sendvič pršuta 300gr', description: 'pršuta Marco Polo, dimljena mocarela, pesto sos, rukola, sirni namaz', price: '4.30€', category: 'еда' },
    { name: 'Sendvič mortadela 300gr', description: 'Mortadella Bologna sa pistaćima, krem sir, mocarela, pesto sos, svježi bosiljak, aceto balsamico', price: '4.30€', category: 'еда' },
    { name: 'Tiramisu 200gr', description: 'Kolači', price: '3.20€', category: 'еда' },
    { name: 'Toffee Caramel Cheesecake 150gr', description: 'Kolači', price: '3.20€', category: 'еда' },
    { name: 'Pistachio cheesecake 150gr', description: 'Kolači', price: '3.20€', category: 'еда' },
    { name: 'Strawberry cheesecake 150gr', description: 'Kolači', price: '3.20€', category: 'еда' },
    { name: 'Kroasan 65gr', description: 'Peciva', price: '1.50€', category: 'еда' },
    { name: 'Čokoladni kroasan 80gr', description: 'Peciva', price: '2.00€', category: 'еда' },
    { name: 'Vanila kroasan 80gr', description: 'Peciva', price: '2.60€', category: 'еда' },
    { name: 'Pistaći kroasan 120gr', description: 'Peciva', price: '3.30€', category: 'еда' },
    { name: 'Caprese kroasan 🥦 120gr', description: 'mocarela, pesto, cherry paradajz, svježi bosiljak', price: '3.40€', category: 'еда' },
    { name: 'Avokado-losos kroasan 🥦 120gr', description: 'avokado, dimljeni file lososa, krem sir, cherry paradajz, domaći sos, biber', price: '4.20€', category: 'еда' },
    { name: 'Chorizo kroasan 250gr', description: 'chorizo salama, svježa mocarela, zelena salata, sušeni paradajz, domaći namaz', price: '3.90€', category: 'еда' },
    { name: 'Ćuretina kroasan 250gr', description: 'dimljena ćuretina, svježa mocarela, jaje, domaći namaz', price: '3.80€', category: 'еда' },
    { name: 'Krofna 70gr', description: 'slana karamela / jagoda', price: '2.00€', category: 'еда' },
    { name: 'Domaća krofna PISTAĆI 200gr', description: null, price: '2.60€', category: 'еда' },
    { name: 'Domaća krofna ČOKOLADA 200gr', description: 'Crna čokolada', price: '2.60€', category: 'еда' },
    { name: 'Domaća krofna JAGODA 120g', description: null, price: '2.60€', category: 'еда' },
    { name: 'Cookie 80gr', description: 'Čokoladni', price: '1.80€', category: 'еда' },
    { name: 'Lemon bread 50gr', description: null, price: '1.40€', category: 'еда' },

    { name: 'Blend IV 100gr', description: '100% arabika - Guatemala, El Salvador, Brazil, India', price: '6.80€', category: 'kafe i opreme' },
    { name: 'Kenya Muthigi - Ini Microlot 100gr', description: 'Regija: Kirinyaga; Sorte: SL-28, Ruiru 11; Note: citrus, zelena jabuka, karamela, bijela čokolada; Tijelo: srednje; Kisjelost: visoka; Proces: prani; Nadmorska visina: 1600m; Prženje: srednje', price: '10.00€', category: 'kafe i opreme' },
    { name: 'Columbia Narino 100gr', description: 'Regija: Narino; Sorte: Caturra i Catuai; Note: Cimet, kardamom, suvo voće, brusnica; Tijelo: srednje; Kisjelost: srednja; Proces: prani; Nadmorska visina: 1600-1800m; Prženje: srednje', price: '12.80€', category: 'kafe i opreme' },
    { name: 'Premium Domaća mljevena kafa 200gr', description: 'MLJEVENA KAFA', price: '3.20€', category: 'kafe i opreme' },
    { name: 'Paper Filters 100kom', description: 'HARIO PROIZVODI', price: '9.50€', category: 'kafe i opreme' },
    { name: 'Range Server 360ml', description: 'HARIO PROIZVODI', price: '14.50€', category: 'kafe i opreme' },
    { name: 'Range Server 600ml', description: 'HARIO PROIZVODI', price: '28.00€', category: 'kafe i opreme' },
    { name: 'V60 Ceramic Dripper', description: 'HARIO PROIZVODI', price: '27.50€', category: 'kafe i opreme' },
    { name: 'MUGEN Ceramic Dripper', description: 'HARIO PROIZVODI', price: '31.00€', category: 'kafe i opreme' },
    { name: 'HARIO Drip Scale', description: 'HARIO PROIZVODI', price: '68.00€', category: 'kafe i opreme' },
    { name: 'SHIZUKU Slow Dripper', description: 'HARIO PROIZVODI', price: '75.00€', category: 'kafe i opreme' }
];

const translations = {
    sr: {
        logo: "fabrika coffee",
        nav_about: "O nama",
        nav_menu: "Meni",
        nav_specialty: "Specijalitet",
        nav_locations: "Lokacije",
        nav_contact: "Kontakt",
        hero_eyebrow: "Specijalitet kafa",
        hero_title: "fabrika coffee",
        hero_subtitle: "Vrhunska kafa, svježe pecivo i opuštena atmosfera u Podgorici i Herceg Novom.",
        hero_cta_primary: "Pogledaj meni",
        hero_cta_secondary: "Naruči putem Glova",
        widget_locations_text: "5 lokacija (Podgorica & Herceg Novi)",
        widget_btn_locations: "Izaberi lokaciju",
        about_heading: "O nama",
        about_desc_1: "U srcu Crne Gore stvaramo prostor gdje se susreću strast prema vrhunskom zrnu, zanatsko umijeće i topla energija gradova u kojima živimo.",
        about_desc_2: "Veliki prozori, miris svježe pečenih kroasana, sunčevi zraci i pažljivo odabrana muzika čine svaku šoljicu kafe posebnim ritualom.",
        menu_heading: "Meni",
        menu_sub: "Istražite našu pažljivo kreiranu ponudu napitaka, peciva i opreme.",
        cat_coffee: "Kafa",
        cat_flavored: "Hladna i Slatka Kafa",
        cat_filter: "Filter i V60",
        cat_tea: "Čaj",
        cat_drinks: "Sokovi i Vode",
        cat_alcohol: "Alkohol",
        cat_wine: "Vino",
        cat_additions: "Dodaci",
        cat_food: "Hrana i Peciva",
        cat_equipment: "Kafa u Zrnu i Oprema",
        specialty_heading: "Specijalitet kafa i oprema",
        specialty_body: "Otkrijte naš svijet pažljivo odabranih zrna, alternativnih metoda pripreme i profesionalne opreme za pripremu savršene kafe kod kuće.",
        spec_kenya_desc: "Regija: Kirinyaga; Sorte: SL-28, Ruiru 11; Note: citrus, zelena jabuka, karamela, bijela čokolada; Tijelo: srednje; Kisjelost: visoka; Proces: prani; Nadmorska visina: 1600m; Prženje: srednje",
        spec_columbia_desc: "Regija: Narino; Sorte: Caturra i Catuai; Note: Cimet, kardamom, suvo voće, brusnica; Tijelo: srednje; Kisjelost: srednja; Proces: prani; Nadmorska visina: 1600-1800m; Prženje: srednje",
        spec_eq_badge: "Oprema",
        spec_eq_desc: "Vrhunska japanska oprema za kućno filtriranje i slow drip pripremu kafe.",
        locations_heading: "Naše lokacije",
        route_btn: "Pogledaj na mapi",
        contact_heading: "Kontakt",
        contact_delivery_title: "Naruči kući ili u kancelariju",
        contact_delivery_sub: "Dostavljamo vaš omiljeni espresso, kroasane i kafu u zrnu direktno na vrata.",
        contact_phone_label: "Telefon",
        contact_address_label: "Adresa",
        contact_address_text: "Podgorica (4 lokacije) & Herceg Novi (1 lokacija)",
        sticky_menu: "Meni",
        sticky_call: "Poziv",
        footer_copy: "© fabrika coffee. Sva prava zadržana."
    },
    en: {
        logo: "fabrika coffee",
        nav_about: "About us",
        nav_menu: "Menu",
        nav_specialty: "Specialty",
        nav_locations: "Locations",
        nav_contact: "Contact",
        hero_eyebrow: "Specialty coffee",
        hero_title: "fabrika coffee",
        hero_subtitle: "Premium coffee, fresh pastries and a cozy atmosphere in Podgorica and Herceg Novi.",
        hero_cta_primary: "View menu",
        hero_cta_secondary: "Order via Glovo",
        widget_locations_text: "5 locations (Podgorica & Herceg Novi)",
        widget_btn_locations: "Choose location",
        about_heading: "About us",
        about_desc_1: "In the heart of Montenegro, we create a space where passion for premium beans, craftsmanship, and the warm energy of our cities meet.",
        about_desc_2: "Large windows, the scent of freshly baked croissants, sunlight, and carefully selected music make every cup of coffee a special ritual.",
        menu_heading: "Menu",
        menu_sub: "Explore our carefully crafted selection of beverages, pastries, and equipment.",
        cat_coffee: "Coffee",
        cat_flavored: "Cold & Sweet Coffee",
        cat_filter: "Filter & V60",
        cat_tea: "Tea",
        cat_drinks: "Juices & Waters",
        cat_alcohol: "Alcohol",
        cat_wine: "Wine",
        cat_additions: "Additions",
        cat_food: "Food & Pastries",
        cat_equipment: "Coffee Beans & Gear",
        specialty_heading: "Specialty Coffee & Equipment",
        specialty_body: "Discover our world of carefully selected beans, alternative brewing methods, and professional equipment for preparing the perfect coffee at home.",
        spec_kenya_desc: "Region: Kirinyaga; Varieties: SL-28, Ruiru 11; Notes: citrus, green apple, caramel, white chocolate; Body: medium; Acidity: high; Process: washed; Altitude: 1600m; Roast: medium",
        spec_columbia_desc: "Region: Narino; Varieties: Caturra & Catuai; Notes: Cinnamon, cardamom, dried fruit, cranberry; Body: medium; Acidity: medium; Process: washed; Altitude: 1600-1800m; Roast: medium",
        spec_eq_badge: "Equipment",
        spec_eq_desc: "Top Japanese equipment for home filter and slow drip coffee preparation.",
        locations_heading: "Our locations",
        route_btn: "View on map",
        contact_heading: "Contact",
        contact_delivery_title: "Order home or to the office",
        contact_delivery_sub: "We deliver your favorite espresso, croissants, and coffee beans straight to your door.",
        contact_phone_label: "Phone",
        contact_address_label: "Address",
        contact_address_text: "Podgorica (4 locations) & Herceg Novi (1 location)",
        sticky_menu: "Menu",
        sticky_call: "Call",
        footer_copy: "© fabrika coffee. All rights reserved."
    },
    ru: {
        logo: "fabrika coffee",
        nav_about: "О нас",
        nav_menu: "Меню",
        nav_specialty: "Спешелти",
        nav_locations: "Локации",
        nav_contact: "Контакты",
        hero_eyebrow: "Спешелти кофе",
        hero_title: "fabrika coffee",
        hero_subtitle: "Премиальный кофе, свежая выпечка и уютная атмосфера в Подгорице и Херцег-Нови.",
        hero_cta_primary: "Посмотреть меню",
        hero_cta_secondary: "Заказать через Glovo",
        widget_locations_text: "5 точек (Подгорица и Херцег-Нови)",
        widget_btn_locations: "Выбрать локацию",
        about_heading: "О нас",
        about_desc_1: "В сердце Черногории мы создаем пространство, где встречаются страсть к отборному зерну, ремесленное мастерство и теплая энергия городов, в которых мы живем.",
        about_desc_2: "Большие окна, запах свежеиспеченных круассанов, лучи солнца и тщательно подобранная музыка делают каждую чашку кофе особенным ритуалом.",
        menu_heading: "Меню",
        menu_sub: "Исследуйте нашу тщательно созданную коллекцию напитков, выпечки и оборудования.",
        cat_coffee: "Кофе",
        cat_flavored: "Холодный и сладкий кофе",
        cat_filter: "Фильтр и V60",
        cat_tea: "Чай",
        cat_drinks: "Соки и вода",
        cat_alcohol: "Алкоголь",
        cat_wine: "Вино",
        cat_additions: "Добавки",
        cat_food: "Еда и выпечка",
        cat_equipment: "Зерновой кофе и оборудование",
        specialty_heading: "Спешелти кофе и оборудование",
        specialty_body: "Откройте для себя наш мир тщательно отобранных зерен, альтернативных способов заваривания и профессионального оборудования для приготовления идеального кофе дома.",
        spec_kenya_desc: "Регион: Кириньяга; Разновидности: SL-28, Руиру 11; Ноты: цитрус, зеленое яблоко, карамель, белый шоколад; Тело: среднее; Кислотность: высокая; Обработка: мытая; Высота: 1600м; Обжарка: средняя",
        spec_columbia_desc: "Регион: Нариньо; Разновидности: Катурра и Катуаи; Ноты: корица, кардамон, сухофрукты, клюква; Тело: среднее; Кислотность: средняя; Обработка: мытая; Высота: 1600-1800м; Обжарка: средняя",
        spec_eq_badge: "Оборудование",
        spec_eq_desc: "Лучшее японское оборудование для домашнего фильтрования и slow drip приготовления кофе.",
        locations_heading: "Наши локации",
        route_btn: "Посмотреть на карте",
        contact_heading: "Контакты",
        contact_delivery_title: "Заказать домой или в офис",
        contact_delivery_sub: "Доставляем ваш любимый эспрессо, круассаны и зерновой кофе прямо к вашей двери.",
        contact_phone_label: "Телефон",
        contact_address_label: "Адрес",
        contact_address_text: "Подгорица (4 точки) и Херцег-Нови (1 точка)",
        sticky_menu: "Меню",
        sticky_call: "Звонок",
        footer_copy: "© fabrika coffee. Все права защищены."
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // Current Language State
    let currentLang = 'sr';

    // DOM Elements
    const burgerToggle = document.getElementById('burgerToggle');
    const mobileNav = document.getElementById('mobileNav');
    const menuGrid = document.getElementById('menuGrid');
    const menuCategories = document.getElementById('menuCategories');
    const langBtns = document.querySelectorAll('.lang-btn');
    const specialtyBg = document.getElementById('specialtyBg');

    // Toggle Mobile Navigation
    burgerToggle.addEventListener('click', () => {
        mobileNav.classList.toggle('open');
        document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });

    // Close mobile nav on link click
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // Language Switcher Handler
    function setLanguage(lang) {
        currentLang = lang;
        langBtns.forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });
    }

    langBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const lang = e.target.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    // Render Menu Items
    function renderMenu(category) {
        menuGrid.innerHTML = '';
        const filtered = menuData.filter(item => item.category === category);

        if (filtered.length === 0) {
            menuGrid.innerHTML = '<p style="color: rgba(245,239,230,0.5);">Nema stavki u ovoj kategoriji.</p>';
            return;
        }

        filtered.forEach(item => {
            const card = document.createElement('div');
            card.className = 'menu-item-card';
            
            const infoDiv = document.createElement('div');
            infoDiv.className = 'menu-item-info';
            
            const title = document.createElement('h4');
            title.textContent = item.name;
            infoDiv.appendChild(title);

            if (item.description) {
                const desc = document.createElement('p');
                desc.textContent = item.description;
                infoDiv.appendChild(desc);
            }

            const priceDiv = document.createElement('div');
            priceDiv.className = 'menu-item-price';
            priceDiv.textContent = item.price;

            card.appendChild(infoDiv);
            card.appendChild(priceDiv);
            menuGrid.appendChild(card);
        });
    }

    // Menu Category Switcher
    menuCategories.addEventListener('click', (e) => {
        if (e.target.classList.contains('cat-btn')) {
            document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            const category = e.target.getAttribute('data-category');
            renderMenu(category);
        }
    });

    // Initial Menu Render (Kafa)
    renderMenu('кофе');

    // WOW-Moment Parallax effect on scroll for Specialty section
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const specialtySec = document.getElementById('specialty');
        if (!specialtySec) return;

        const rect = specialtySec.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const offset = (window.innerHeight - rect.top) * 0.05;
            if (specialtyBg) {
                specialtyBg.style.transform = `scale(1.1) translateY(${offset}px)`;
            }
        }
    });
});
