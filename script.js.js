 
 images = [
    "imagesrabat/rabat-maroc.jpg",
    "imagesrabat/rabat-maroc1.jpg",
    "imagesrabat/rabat-maroc2.jpg",
    "imagesrabat/rabat-maroc3.jpg"
];

 index = 0;
 diapo = document.getElementById("diapo");

function changerImage() {
    index = (index + 1) % images.length;
    diapo.src = images[index];
}

setInterval(changerImage, 4000);



 carte = document.getElementById("carte-img");

if (carte) {
    carte.addEventListener("mouseover", function () {
        carte.classList.add("zoom");
    });

    carte.addEventListener("mouseout", function () {
        carte.classList.remove("zoom");
    });
}



function showInfo(type) {
     details = document.getElementById("details");

    if (!details) return;

    if (type == "musee") {
        details.innerHTML = `
        <h3>Musées de Rabat</h3>

        <div class="mini-container">

            <div class="mini-card">
                <img src="imagesrabat/musee-M5.jpeg" alt="Musée Mohammed VI">
                <h4>Musée Mohammed VI</h4>
                <button onclick="window.open('https://share.google/Bvn404gKNMo1UOgBs')">
                    📍 Voir la localisation
                </button>
            </div>

            <div class="mini-card">
                <img src="imagesrabat/musee-photographie.jpeg" alt="Musée de la photographie">
                <h4>Musée de la photographie</h4>
                <button onclick="window.open('https://share.google/BxhYUWquySGMvVs1d')">
                    📍 Voir la localisation
                </button>
            </div>

            <div class="mini-card">
                <img src="imagesrabat/villa-des-arts.jpeg" alt="Villa des arts">
                <h4>Villa des arts</h4>
                <button onclick="window.open('https://share.google/EtcWr5GNd1QGMlaUc')"> 
                   📍 Voir la localisation
                </button>
            </div>

            <div class="mini-card">
                <img src="imagesrabat/Musée-de-l'Histoire-et-des-Civilisations.jpeg" alt="Musée de l'Histoire">
                <h4>Musée de l'Histoire et des Civilisations</h4>
                <button onclick="window.open('https://maps.app.goo.gl/YougdZ9pNPVg4uaZ6')">
                    📍 Voir la localisation
                </button>
            </div>
         <div class="mini-card">
    <img src="imagesrabat/musee-paure.jpeg" alt="Musée des Oudayas">
    <h4>Musée des Oudayas</h4>
    <button onclick="window.open('https://maps.app.goo.gl/esy7u8tHFf66WYB89')">
        📍 Voir la localisation
    </button>
</div>

<div class="mini-card">
    <img src="imagesrabat/musee-maroc-telecom.jpeg" alt="Musée Maroc Telecom">
    <h4>Musée  Maroc Telecom</h4>
    <button onclick="window.open('https://maps.app.goo.gl/jyg3sKfGNFXtgAWP8')">
        📍 Voir la localisation
    </button>
</div>
  <div class="mini-card">
    <img src="imagesrabat/musse-bank.jpeg" alt="Musée de la Monnaie de Bank Al-Maghrib">
    <h4>Musée de la Monnaie de Bank Al-Maghrib</h4>
    <button onclick="window.open('https://maps.app.goo.gl/E1rJMm5i3ms1Cky59')">
        📍 Voir la localisation
    </button>
</div>  
<div class="mini-card">
    <img src="imagesrabat/musee-poste.jpeg" alt="Musée de la Poste">
    <h4>Musée de la Poste</h4>
    <button onclick="window.open('https://maps.app.goo.gl/8niL8LxC3bqPDyPR6')">
        📍 Voir la localisation
    </button>
</div> 
        </div>
        `;
    }
    if (type == "cafe") {
    details.innerHTML = `
        <h3>Cafés à Rabat</h3>

        <div class="mini-container">
            <div class="mini-card">
                <img src="imagesrabat/cafe1.jpeg" alt=" Tangerino  ">
                <h4> Tangerino </h4>
                <button onclick="window.open('https://maps.app.goo.gl/qPUFTLk7uL5Q2Mhx5')">
                    📍 Voir la localisation
                </button>
            </div>

            <div class="mini-card">
                <img src="imagesrabat/cafe2.jpeg" alt="Le Dhow">
                <h4>Le Dhow</h4>
                <button onclick="window.open('https://maps.app.goo.gl/HwMVNQBHYCgntoqQA')">
                    📍 Voir la localisation
                </button>
            </div>

            <div class="mini-card">
                <img src="imagesrabat/cafe3.jpeg" alt="Le Dinarjat">
                <h4>Le Dinarjat</h4>
                <button onclick="window.open('https://maps.app.goo.gl/QmiZ4Dum5S5NKYbVA')">
                    📍 Voir la localisation
                </button>
            </div>

            <div class="mini-card">
                <img src="imagesrabat/cafe4.jpeg" alt="Dar Naji">
                <h4>Dar Naji</h4>
                <button onclick="window.open('https://maps.app.goo.gl/g1qLvqAyqET3pLr4A')">
                    📍 Voir la localisation
                </button>
            </div>
             <div class="mini-card">
                <img src="imagesrabat/cafe5.jpeg" alt="Verdello ">
                <h4>Verdello </h4>
                <button onclick="window.open('https://maps.app.goo.gl/953mfbVNEjNDJ39S7')">
                    📍 Voir la localisation
                </button>
            </div>
              <div class="mini-card">
                <img src="imagesrabat/cafe6.jpeg" alt="La Brise ">
                <h4>La Brise </h4>
                <button onclick="window.open('https://maps.app.goo.gl/ARAtCxVcQraS1sv7A')">
                    📍 Voir la localisation
                </button>
            </div>
             <div class="mini-card">
                <img src="imagesrabat/cafe7.jpeg" alt="Golden Fish  ">
                <h4>Golden Fish  </h4>
                <button onclick="window.open('https://maps.app.goo.gl/Lbv4YG1BWe8moiSYA')">
                    📍 Voir la localisation
                </button>
            </div>
              <div class="mini-card">
                <img src="imagesrabat/cafe8.jpeg" alt="Le Grill Robuchon  ">
                <h4>Le Grill Robuchon  </h4>
                <button onclick="window.open('https://maps.app.goo.gl/6EckwBisZXk4oTm28')">
                    📍 Voir la localisation
                </button>
            </div>
        </div>
    `;
}
if (type == "balade") {
    details.innerHTML = `
        <h3>Balades à Rabat</h3>

        <div class="mini-container">
            <div class="mini-card">
                <img src="imagesrabat/balade1.jpeg" alt="Jardin d'Essais">
                <h4>Jardin d'Essais</h4>
                <p>Un parc verdoyant idéal pour se promener et se détendre.</p>
                <button onclick="window.open('https://maps.app.goo.gl/xPmaHi9j37jo9B5H8')">
                    📍 Voir la localisation
                </button>
            </div>

            <div class="mini-card">
                <img src="imagesrabat/balade2.jpeg" alt="Parc Hassan II" >
                <h4>Parc Hassan II </h4>
                <p>Parc verdoyant au cœur de la ville, idéal pour se détendre et profiter de la nature.</p>
                <button onclick="window.open('https://maps.app.goo.gl/link2')">
                    📍 Voir la localisation
                </button>
            </div>

            <div class="mini-card">
                <img src="imagesrabat/balade3.jpeg" alt="La Corniche">
                <h4>La Corniche</h4>
                <p>Promenade au bord de l'océan avec vue sur le port de Rabat.</p>
                <button onclick="window.open('https://maps.app.goo.gl/hb1WJTwWZ9fpSSMH9')">
                    📍 Voir la localisation
                </button>
            </div>

            <div class="mini-card">
                <img src="imagesrabat/balade4.jpeg" alt="Médina de Rabat">
                <h4>Médina de Rabat</h4>
                <p>Se perdre dans les ruelles traditionnelles et découvrir l'artisanat local.</p>
                <button onclick="window.open('https://maps.app.goo.gl/VdmhHdrsgvFmWohB6')">
                    📍 Voir la localisation
                </button>
            </div>
             <div class="mini-card">
                <img src="imagesrabat/balade5.jpeg" alt="Jardin Exotique">
                <h4>Jardin Exotique</h4>
                <p>Jardin luxuriant avec des plantes rares et colorées, idéal pour une promenade paisible et rafraîchissante</p>
                <button onclick="window.open('https://maps.app.goo.gl/9cADTtgQDX63gfDJ9')">
                    📍 Voir la localisation
                </button>
            </div>
               <div class="mini-card">
                <img src="imagesrabat/balade6.jpeg" alt="Oulja">
                <h4>Oulja</h4>
                <p>Lieu traditionnel où l’on découvre les essences et savoir-faire ancestraux du Maroc, parfait pour une balade culturelle</p>
                <button onclick="window.open('https://maps.app.goo.gl/9cADTtgQDX63gfDJ9')">
                    📍 Voir la localisation
                </button>
            </div>
             <div class="mini-card">
                <img src="imagesrabat/balade7.jpeg" alt="plage rabat">
                <h4>Plage Rabat</h4>
                <p>Plage tranquille au bord de l’océan, idéale pour se promener, se détendre et profiter du coucher de soleil.</p>
                <button onclick="window.open('https://maps.app.goo.gl/E3vV9AWWJCRDkK2X8')">
                    📍 Voir la localisation
                </button>
            </div>
            <div class="mini-card">
                <img src="imagesrabat/balade8.jpeg" alt="Marina Bouregreg">
                <h4>Marina Bouregreg</h4>
                <p>Balade au bord du Bouregreg avec vue sur la Marina.</p>
                <button onclick="window.open('https://maps.app.goo.gl/DFupiYrAsXEhNG2q7')">
                    📍 Voir la localisation
                </button>
            </div>
        </div>
    `;
}

if (type == "hotel") {
    details.innerHTML = `
        <h3>Hôtels à Rabat</h3>

        <div class="mini-container">
            <div class="mini-card">
             <img src="imagesrabat/hotel1.jpeg" alt="The Ritz-Carlton Rabat, Dar Es Salam">
                <h4>The Ritz-Carlton Rabat, Dar Es Salam</h4>
                <button onclick="window.open('https://maps.app.goo.gl/pHS2gQhMopWEFjsW8')">
                    📍 Voir la localisation
                </button>
            </div>

            <div class="mini-card">
             <img src="imagesrabat/hotel2.jpeg" alt="Fairmont La Marina Rabat Sale Hotel And Residences">
                <h4>Fairmont La Marina Rabat Sale Hotel And Residences</h4>
                <button onclick="window.open('https://maps.app.goo.gl/VVWPtcT3GM7QArpS8')">
                    📍 Voir la localisation
                </button>
            </div>
            <div class="mini-card">
             <img src="imagesrabat/hotel3.jpeg" alt="Hotel Marriott ">
                <h4>Rabat Marriott Hotel</h4>
                <button onclick="window.open('https://maps.app.goo.gl/qAKbZyevqppq8JkL6')">
                    📍 Voir la localisation
                </button>
            </div>
            <div class="mini-card">
             <img src="imagesrabat/hotel4.jpeg" alt="Hotel Borj ">
                <h4>Hotel Borj Rabat </h4>
                <button onclick="window.open('https://maps.app.goo.gl/sut1C2wKGpgjuS3a7')">
                    📍 Voir la localisation
                </button>
            </div>
            <div class="mini-card">
             <img src="imagesrabat/hotel5.jpeg" alt="Hotel The View Rabat  ">
                <h4>Hotel The View Rabat </h4>
                <button onclick="window.open('https://maps.app.goo.gl/9YJ7MHvMTXhPCBeF8')">
                    📍 Voir la localisation
                </button>
            </div>
             <div class="mini-card">
             <img src="imagesrabat/hotel6.jpeg" alt="Hotel Four Seasons Rabat  ">
                <h4>Hotel Four Seasons Rabat </h4>
                <button onclick="window.open('https://maps.app.goo.gl/tH69dJMGQwqc7dkt8')">
                    📍 Voir la localisation
                </button>
            </div>
             <div class="mini-card">
             <img src="imagesrabat/hotel7.jpeg" alt="Hotel Farah Rabat  ">
                <h4>Hotel Farah Rabat </h4>
                <button onclick="window.open('https://maps.app.goo.gl/dGPZirvd6U3EhMjLA')">
                    📍 Voir la localisation
                </button>
            </div>
              <div class="mini-card">
             <img src="imagesrabat/hotel8.jpeg" alt="La Tour Hassan Palace  ">
                <h4>La Tour Hassan Palace </h4>
                <button onclick="window.open('https://maps.app.goo.gl/zr82vunu3PHPEX1g7')">
                    📍 Voir la localisation
                </button>
            </div>
            <div class="mini-card">
             <img src="imagesrabat/hotel9.jpeg" alt="Story Rabat ">
                <h4>Story Rabat  </h4>
                <button onclick="window.open('https://maps.app.goo.gl/suh284PpwZU6sJkG6')">
                    📍 Voir la localisation
                </button>
            </div><div class="mini-card">
             <img src="imagesrabat/hotel10.jpeg" alt="Sofitel Rabat ">
                <h4>Sofitel Rabat  </h4>
                <button onclick="window.open('https://maps.app.goo.gl/a443qkdKYKsAHVy89')">
                    📍 Voir la localisation
                </button>
            </div><div class="mini-card">
             <img src="imagesrabat/hotel11.jpeg" alt="Ibis Rabat ">
                <h4>Ibis Rabat </h4>
                <button onclick="window.open('https://maps.app.goo.gl/nHPAErC8rUPrsgdt7')">
                    📍 Voir la localisation
                </button>
            </div><div class="mini-card">
             <img src="imagesrabat/hotel12.jpeg" alt="Conrad Rabat Arzana  ">
                <h4>Conrad Rabat Arzana </h4>
                <button onclick="window.open('https://maps.app.goo.gl/s7iBKWH3RmXWPrKDA')">
                    📍 Voir la localisation
                </button>
            </div>
        </div>
    `;
}
if (type == "riad") {
    details.innerHTML = `
        <h3>Riads à Rabat</h3>

        <div class="mini-container">
            <div class="mini-card">
             <img src="imagesrabat/riad1.jpeg" alt="Riad Zyo">
                <h4>Riad Zyo</h4>
                <button onclick="window.open('https://maps.app.goo.gl/atcw1LVgNqT9EZ9c7')">
                    📍 Voir la localisation
                </button>
            </div>

            <div class="mini-card">
             <img src="imagesrabat/riad2.jpeg" alt="Riad Kalaa ">
                <h4>Riad Kalaa </h4>
                <button onclick="window.open('https://maps.app.goo.gl/hrGRmnMmgXensENq9')">
                    📍 Voir la localisation
                </button>
            </div>
            <div class="mini-card">
             <img src="imagesrabat/riad3.jpeg" alt="Riad Meftaha">
                <h4>Riad Meftaha</h4>
                <button onclick="window.open('https://maps.app.goo.gl/DpA33Xxu4GKnnDqQ8')">
                    📍 Voir la localisation
                </button>
            </div>
            <div class="mini-card">
             <img src="imagesrabat/riad4.jpeg" alt="Dar Kika Salam  ">
                <h4>Dar Kika Salam  </h4>
                <button onclick="window.open('https://maps.app.goo.gl/Hfw6GF7y3u5vYx4m7')">
                    📍 Voir la localisation
                </button>
            </div>
            <div class="mini-card">
             <img src="imagesrabat/riad5.jpeg" alt="Riad Dar Dar  ">
                <h4>Riad Dar Dar  </h4>
                <button onclick="window.open('https://maps.app.goo.gl/z2EE2b5y88WFegsA8')">
                    📍 Voir la localisation
                </button>
            </div>
             <div class="mini-card">
             <img src="imagesrabat/riad6.jpeg" alt="Riad El Bir  ">
                <h4>Riad El Bir  </h4>
                <button onclick="window.open('https://maps.app.goo.gl/pTRvMUUXnnzgHAqh7')">
                    📍 Voir la localisation
                </button>
            </div>
             <div class="mini-card">
             <img src="imagesrabat/riad7.jpeg" alt="L'Alcazar  ">
                <h4>L'Alcazar </h4>
                <button onclick="window.open('https://maps.app.goo.gl/h4V2T9Cqsx9K4Hxp9')">
                    📍 Voir la localisation
                </button>
            </div>
              <div class="mini-card">
             <img src="imagesrabat/riad8.jpeg" alt="Saba's House (Riad Dar Saba)">
                <h4>Saba's House (Riad Dar Saba) </h4>
                <button onclick="window.open('https://maps.app.goo.gl/8zJzVs66ropaGW47A')">
                    📍 Voir la localisation
                </button>
            </div> 
        </div>
    `;
}
if (type == "mall") {
    details.innerHTML = `
        <h3>Malls à Rabat</h3>

        <div class="mini-container">
            <div class="mini-card">
             <img src="imagesrabat/mall1.jpeg" alt="Le Mall du Carrousel">
                <h4>Le Mall du Carrousel</h4>
                <button onclick="window.open('https://maps.app.goo.gl/u9Pp247QpXV3z2tG7')">
                    📍 Voir la localisation
                </button>
            </div>

            <div class="mini-card">
             <img src="imagesrabat/mall2.jpeg" alt="Arribat center">
                <h4>Arribat center</h4>
                <button onclick="window.open('https://maps.app.goo.gl/2XHCecnG9xtvqt8v6')">
                    📍 Voir la localisation
                </button>
            </div>
            <div class="mini-card">
             <img src="imagesrabat/mall3.jpeg" alt="Ryad Square">
                <h4>Ryad Square</h4>
                <button onclick="window.open('https://maps.app.goo.gl/puG8dTmEbBCWv2vf6')">
                    📍 Voir la localisation
                </button>
            </div>
            <div class="mini-card">
             <img src="imagesrabat/mall4.jpeg" alt="Mega Mall  ">
                <h4>Mega Mall </h4>
                <button onclick="window.open('https://maps.app.goo.gl/pPgEoWohDJKVVpxGA')">
                    📍 Voir la localisation
                </button>
            </div>
            <div class="mini-card">
             <img src="imagesrabat/mall5.jpeg" alt="Complexe Al Manal  ">
                <h4>Complexe Al Manal</h4>
                <button onclick="window.open('https://maps.app.goo.gl/zZRxftb8BspovFr17')">
                    📍 Voir la localisation
                </button>
            </div>
             <div class="mini-card">
             <img src="imagesrabat/mall6.jpeg" alt="Rue des Consuls ">
                <h4>Rue des Consuls  </h4>
                <button onclick="window.open('https://maps.app.goo.gl/x34BcEDMeT9fGDVC9')">
                    📍 Voir la localisation
                </button>
            </div>
             <div class="mini-card">
             <img src="imagesrabat/mall7.jpeg" alt="Avenue Mohammed 5 ">
                <h4>Avenue Mohammed 5 </h4>
                <button onclick="window.open('https://maps.app.goo.gl/pRCj2wQUUzgHhGrS9')">
                    📍 Voir la localisation
                </button>
            </div>
              <div class="mini-card">
             <img src="imagesrabat/mall8.jpeg" alt="Avenue Fal Ould Oumeir ">
                <h4> Avenue Fal Ould Oumeir</h4>
                <button onclick="window.open('https://maps.app.goo.gl/XgvFUebPXC3sDe6D9')">
                    📍 Voir la localisation
                </button>
            </div>
        </div>
    `;
}
if (type == "activite") {
    details.innerHTML = `
        <h3>Activités à Rabat</h3>

        <div class="mini-container">
            <div class="mini-card">
             <img src="imagesrabat/activite1.jpeg" alt="Royal Kids">
                <h4>Royal Kids</h4>
            </div>

            <div class="mini-card">
             <img src="imagesrabat/activite2.jpeg" alt="Bowling">
                <h4>Bowling</h4>
            </div>
            <div class="mini-card">
             <img src="imagesrabat/activite3.jpeg" alt="Padel">
                <h4>Padel</h4>
            </div>
            <div class="mini-card">
             <img src="imagesrabat/activite4.jpeg" alt="Kayak ">
                <h4>Kayak </h4>
            </div>
            <div class="mini-card">
             <img src="imagesrabat/activite5.jpeg" alt="Surf ">
                <h4>Surf</h4>
            </div>
             <div class="mini-card">
             <img src="imagesrabat/activite6.jpeg" alt="Tuk Tuk ">
                <h4>Tuk Tuk   </h4>
            </div>
             <div class="mini-card">
             <img src="imagesrabat/activite7.jpeg" alt="Parapente ">
                <h4>Parapente </h4>
            </div>
              <div class="mini-card">
             <img src="imagesrabat/activite8.jpeg" alt="Equitation ">
                <h4> Equitation</h4>
            </div>
             <div class="mini-card">
             <img src="imagesrabat/activite9.jpeg" alt="Patinoire ">
                <h4>Patinoire</h4>
            </div>
             <div class="mini-card">
             <img src="imagesrabat/actovite10.jpeg" alt="Club Lazar ">
                <h4>Club Lazar</h4>
            </div>
            <div class="mini-card">
             <img src="imagesrabat/activite11.jpeg" alt="Balades à vélo ">
                <h4>Balades à vélo</h4>
            </div>
             <div class="mini-card">
             <img src="imagesrabat/activite12.jpeg" alt="Catamaran ">
                <h4>Catamaran</h4>
            </div>
        </div>
    `;
}
if (type == "plage") {
    details.innerHTML = `
        <h3>Les plages de Rabat</h3><br>
         <p>Rabat dispose de la plage principale des Oudayas  et de la plage de Salé,
          tandis que les environs proches abritent des spots réputés comme Harhoura, 
          la Plage des Contrebandiers, Guy-Ville, et la Plage des Nations. 
          Ces lieux offrent un mélange de plages urbaines et de côtes sauvages pour la baignade, 
          le surf et les loisirs</p>
        <div class="mini-container">
            <div class="mini-card">
             <img src="imagesrabat/plage1.jpeg" alt="Plage de Rabat (Oudayas) ">
                <h4>Plage de Rabat (Oudayas) </h4>
                 <button onclick="window.open('https://maps.app.goo.gl/B1WJbynM846j8RJc9')">
                    📍 Voir la localisation
                </button>
            </div>

            <div class="mini-card">
             <img src="imagesrabat/plage2.jpeg" alt="Plage de Salé">
                <h4>Plage de Salé</h4>
                 <button onclick="window.open('https://maps.app.goo.gl/CfLoHM8sFjpRKoEQ6')">
                    📍 Voir la localisation
                </button>
            </div>
            <div class="mini-card">
             <img src="imagesrabat/plage3.jpeg" alt="Plage des Contrebandiers (Val d'Or) ">
                <h4>Plage des Contrebandiers (Val d'Or) </h4>
                 <button onclick="window.open('https://maps.app.goo.gl/7dQy81xSt8TCh7Dt6')">
                    📍 Voir la localisation
                </button>
            </div>
            <div class="mini-card">
             <img src="imagesrabat/plage4.jpeg" alt="Plage de Témara">
                <h4>Plage de Témara</h4>
                 <button onclick="window.open('https://maps.app.goo.gl/jaLnqa58znt1e3b57')">
                    📍 Voir la localisation
                </button>
            </div>
            <div class="mini-card">
             <img src="imagesrabat/plage5.jpeg" alt="Plage Harhoura  ">
                <h4>Plage Harhoura </h4>
                 <button onclick="window.open('https://maps.app.goo.gl/7wvS342UkHrehxTT7')">
                    📍 Voir la localisation
                </button>
            </div>
             <div class="mini-card">
             <img src="imagesrabat/plage6.jpeg" alt="Plage des Sables d'Or">
                <h4>Plage des Sables d'Or</h4>
                 <button onclick="window.open('https://maps.app.goo.gl/Dg6bFhugsyEFFhyj8')">
                    📍 Voir la localisation
                </button>
            </div> 
            <div class="mini-card">
             <img src="imagesrabat/plage7.jpeg" alt="Plage de Skhirat ">
                <h4>Plage de Skhirat </h4>
                 <button onclick="window.open('https://maps.app.goo.gl/qKvoqWxw7aDkVtEV7')">
                    📍 Voir la localisation
                </button>
            </div> 
            <div class="mini-card">
             <img src="imagesrabat/plage8.jpeg" alt="Plage des Nations ">
                <h4>Plage des Nations </h4>
                 <button onclick="window.open('https://maps.app.goo.gl/tswNZdFNwqis63RH8')">
                    📍 Voir la localisation
                </button>
            </div>
           
  `;
}            
    details.style.display = "block";
}

