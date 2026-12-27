// Sammlung für das Zufallsspiel: 470 Einträge plus 30 aus den festen Spielen = 500 Fragen.
// Eine Zeile = Wikipedia-Artikel | richtige Antwort | Stufe (1 leicht, 2 mittel, 3 schwer) und Thema
// Das Foto ist das Hauptbild des Artikels. "de:" am Anfang heißt: Artikel aus der deutschen Wikipedia, sonst englische.
// Themen: s Stadt, m modernes Bauwerk, g Burg oder Schloss, t Kirche, i Moschee, h Tempel, r Antike, d Dorf oder Altstadt,
//         k Küste oder Insel, w Wasser, b Berg, c Fels oder Wüste
const SAMMLUNG = `
Eiffel Tower|Paris, Frankreich|1m
Arc de Triomphe|Paris, Frankreich|1s
Notre-Dame de Paris|Paris, Frankreich|1t
Louvre|Paris, Frankreich|1g
Sacré-Cœur, Paris|Paris, Frankreich|1t
Palace of Versailles|Versailles, Frankreich|1g
Mont-Saint-Michel|Normandie, Frankreich|1k
Étretat|Étretat, Frankreich|2k
Pont du Gard|Provence, Frankreich|2r
Cité de Carcassonne|Carcassonne, Frankreich|1g
Mont Blanc|Chamonix, Frankreich|1b
Château de Chambord|Loiretal, Frankreich|1g
Verdon Gorge|Provence, Frankreich|3c
Dune of Pilat|Arcachon, Frankreich|1c
Rocamadour|Rocamadour, Frankreich|3d
Colosseum|Rom, Italien|1r
Trevi Fountain|Rom, Italien|1s
Pantheon, Rome|Rom, Italien|1r
St. Peter's Basilica|Vatikanstadt|1t
Leaning Tower of Pisa|Pisa, Italien|1s
Rialto Bridge|Venedig, Italien|1s
Grand Canal (Venice)|Venedig, Italien|1s
Florence Cathedral|Florenz, Italien|1t
Milan Cathedral|Mailand, Italien|1t
Mount Vesuvius|Neapel, Italien|1b
Pompeii|Pompeji, Italien|1r
Manarola|Cinque Terre, Italien|1k
Positano|Amalfiküste, Italien|1k
Mount Etna|Sizilien, Italien|1b
Tre Cime di Lavaredo|Dolomiten, Italien|1b
Alberobello|Alberobello, Italien|1d
San Gimignano|Toskana, Italien|2d
Civita di Bagnoregio|Latium, Italien|3d
Scala dei Turchi|Sizilien, Italien|3k
Castel del Monte, Apulia|Apulien, Italien|3g
Sagrada Família|Barcelona, Spanien|1t
Park Güell|Barcelona, Spanien|1s
Alhambra|Granada, Spanien|1g
Guggenheim Museum Bilbao|Bilbao, Spanien|1m
Plaza de España, Seville|Sevilla, Spanien|1s
Royal Palace of Madrid|Madrid, Spanien|1g
Teide|Teneriffa, Spanien|1b
Alcázar of Segovia|Segovia, Spanien|2g
Aqueduct of Segovia|Segovia, Spanien|2r
Mosque–Cathedral of Córdoba|Córdoba, Spanien|2i
Setenil de las Bodegas|Andalusien, Spanien|3d
Gaztelugatxe|Baskenland, Spanien|3k
Belém Tower|Lissabon, Portugal|1g
Pena Palace|Sintra, Portugal|1g
Dom Luís I Bridge|Porto, Portugal|1m
Cabo da Roca|Cabo da Roca, Portugal|2k
Praia da Marinha|Algarve, Portugal|1k
Lagoa das Sete Cidades|Azoren, Portugal|3w
Big Ben|London, Großbritannien|1s
Tower Bridge|London, Großbritannien|1m
Buckingham Palace|London, Großbritannien|1g
London Eye|London, Großbritannien|1m
Stonehenge|Wiltshire, Großbritannien|1r
Edinburgh Castle|Edinburgh, Großbritannien|1g
White Cliffs of Dover|Dover, Großbritannien|1k
Giant's Causeway|Nordirland, Großbritannien|1k
Eilean Donan|Schottische Highlands, Großbritannien|1g
Old Man of Storr|Isle of Skye, Großbritannien|2b
Durdle Door|Dorset, Großbritannien|1k
Royal Crescent|Bath, Großbritannien|3s
Clifton Suspension Bridge|Bristol, Großbritannien|3m
Cliffs of Moher|Cliffs of Moher, Irland|1k
Ha'penny Bridge|Dublin, Irland|1s
Skellig Michael|Skellig Michael, Irland|2k
Kylemore Abbey|Connemara, Irland|3g
Atomium|Brüssel, Belgien|1m
Grand-Place|Brüssel, Belgien|1s
Belfry of Bruges|Brügge, Belgien|1s
Gravensteen|Gent, Belgien|3g
Rijksmuseum|Amsterdam, Niederlande|1s
Kinderdijk|Kinderdijk, Niederlande|1d
Erasmusbrug|Rotterdam, Niederlande|1m
Cube house|Rotterdam, Niederlande|1m
Keukenhof|Lisse, Niederlande|1d
Giethoorn|Giethoorn, Niederlande|1d
Matterhorn|Zermatt, Schweiz|1b
Kapellbrücke|Luzern, Schweiz|1s
Lauterbrunnen|Lauterbrunnen, Schweiz|1b
Château de Chillon|Genfersee, Schweiz|1g
Aletsch Glacier|Wallis, Schweiz|1b
Landwasser Viaduct|Graubünden, Schweiz|2m
Rhine Falls|Schaffhausen, Schweiz|1w
Schönbrunn Palace|Wien, Österreich|1g
St. Stephen's Cathedral, Vienna|Wien, Österreich|1t
Hallstatt|Hallstatt, Österreich|1d
Hohensalzburg Fortress|Salzburg, Österreich|1g
Grossglockner|Hohe Tauern, Österreich|1b
Goldenes Dachl|Innsbruck, Österreich|2s
Melk Abbey|Melk, Österreich|2t
Hochosterwitz Castle|Kärnten, Österreich|3g
Vaduz Castle|Vaduz, Liechtenstein|3g
Monte Carlo Casino|Monte Carlo, Monaco|1s
Nyhavn|Kopenhagen, Dänemark|1s
Kronborg|Helsingør, Dänemark|3g
Møns Klint|Møn, Dänemark|3k
Øresund Bridge|Malmö, Schweden|1m
Turning Torso|Malmö, Schweden|3m
Stockholm City Hall|Stockholm, Schweden|1s
Stortorget|Stockholm, Schweden|1s
Icehotel (Jukkasjärvi)|Jukkasjärvi, Schweden|1d
Geirangerfjord|Geiranger, Norwegen|1w
Preikestolen|Lysefjord, Norwegen|1c
Trolltunga|Hardanger, Norwegen|1c
Bryggen|Bergen, Norwegen|1s
Oslo Opera House|Oslo, Norwegen|1m
Reine, Norway|Lofoten, Norwegen|1k
Nidaros Cathedral|Trondheim, Norwegen|3t
Borgund Stave Church|Borgund, Norwegen|1t
Arctic Cathedral|Tromsø, Norwegen|3t
Helsinki Cathedral|Helsinki, Finnland|1t
Olavinlinna|Savonlinna, Finnland|3g
Hallgrímskirkja|Reykjavík, Island|1t
Skógafoss|Skógar, Island|1w
Gullfoss|Haukadalur, Island|1w
Kirkjufell|Snæfellsnes, Island|1b
Reynisfjara|Vík, Island|2k
Jökulsárlón|Jökulsárlón, Island|1w
House of the Blackheads (Riga)|Riga, Lettland|2s
Hill of Crosses|Šiauliai, Litauen|2t
Trakai Island Castle|Trakai, Litauen|3g
Wawel Castle|Krakau, Polen|1g
Palace of Culture and Science|Warschau, Polen|1m
Charles Bridge|Prag, Tschechien|1s
Prague astronomical clock|Prag, Tschechien|1s
Dancing House|Prag, Tschechien|1m
Český Krumlov Castle|Krumau, Tschechien|1g
Sedlec Ossuary|Kutná Hora, Tschechien|2t
Pravčická brána|Böhmische Schweiz, Tschechien|3c
Bratislava Castle|Bratislava, Slowakei|1g
Hungarian Parliament Building|Budapest, Ungarn|1s
Fisherman's Bastion|Budapest, Ungarn|1g
Széchenyi Chain Bridge|Budapest, Ungarn|1m
Lake Bled|Bled, Slowenien|1w
Predjama Castle|Predjama, Slowenien|2g
Walls of Dubrovnik|Dubrovnik, Kroatien|1g
Pula Arena|Pula, Kroatien|2r
Plitvice Lakes National Park|Plitvicer Seen, Kroatien|1w
Zlatni Rat|Brač, Kroatien|1k
Stari Most|Mostar, Bosnien und Herzegowina|1s
Bay of Kotor|Kotor, Montenegro|2w
Church of Saint Sava|Belgrad, Serbien|2t
Berat|Berat, Albanien|3d
Parthenon|Athen, Griechenland|1r
Oia, Greece|Santorin, Griechenland|1k
Navagio Beach|Zakynthos, Griechenland|1k
White Tower of Thessaloniki|Thessaloniki, Griechenland|3s
Delphi|Delphi, Griechenland|2r
Bran Castle|Siebenbürgen, Rumänien|1g
Rila Monastery|Rila, Bulgarien|2t
Alexander Nevsky Cathedral, Sofia|Sofia, Bulgarien|2t
Saint Sophia Cathedral, Kyiv|Kiew, Ukraine|2t
Azure Window|Gozo, Malta|2k
Valletta|Valletta, Malta|1k
Aphrodite's Rock|Paphos, Zypern|3k
Saint Basil's Cathedral|Moskau, Russland|1t
Church of the Savior on Blood|Sankt Petersburg, Russland|1t
Winter Palace|Sankt Petersburg, Russland|1g
Kizhi Pogost|Karelien, Russland|3t
Hagia Sophia|Istanbul, Türkei|1i
Blue Mosque, Istanbul|Istanbul, Türkei|1i
Galata Tower|Istanbul, Türkei|1s
Pamukkale|Pamukkale, Türkei|1w
Library of Celsus|Ephesos, Türkei|1r
Mount Nemrut|Nemrut, Türkei|3r
Sümela Monastery|Trabzon, Türkei|3t
Gergeti Trinity Church|Stepanzminda, Georgien|3t
Khor Virap|Ararat-Ebene, Armenien|3t
Petra|Petra, Jordanien|1r
Wadi Rum|Wadi Rum, Jordanien|1c
Baalbek|Baalbek, Libanon|3r
Burj Khalifa|Dubai, Vereinigte Arabische Emirate|1m
Palm Jumeirah|Dubai, Vereinigte Arabische Emirate|1k
Kingdom Centre|Riad, Saudi-Arabien|2m
Azadi Tower|Teheran, Iran|2m
Persepolis|Persepolis, Iran|1r
Nasir-ol-Molk Mosque|Schiras, Iran|3i
Shah Mosque (Isfahan)|Isfahan, Iran|3i
Darvaza gas crater|Karakum-Wüste, Turkmenistan|2c
Itchan Kala|Chiwa, Usbekistan|3i
Badshahi Mosque|Lahore, Pakistan|3i
K2|Karakorum, Pakistan|1b
Taj Mahal|Agra, Indien|1i
Hawa Mahal|Jaipur, Indien|1g
Harmandir Sahib|Amritsar, Indien|1h
Gateway of India|Mumbai, Indien|1s
India Gate|Neu-Delhi, Indien|1s
Lotus Temple|Neu-Delhi, Indien|1m
Meenakshi Temple|Madurai, Indien|2h
Mysore Palace|Mysuru, Indien|3g
Mehrangarh|Jodhpur, Indien|3g
Mount Everest|Himalaya, Nepal|1b
Boudhanath|Kathmandu, Nepal|1h
Paro Taktsang|Paro, Bhutan|1h
Temple of the Tooth|Kandy, Sri Lanka|3h
Nine Arch Bridge, Demodara|Ella, Sri Lanka|3m
Malé|Malé, Malediven|1k
Shwedagon Pagoda|Rangun, Myanmar|1h
Wat Arun|Bangkok, Thailand|1h
Grand Palace|Bangkok, Thailand|1g
Ko Tapu|Phang-Nga-Bucht, Thailand|1k
Wat Rong Khun|Chiang Rai, Thailand|2h
Wat Phra Si Sanphet|Ayutthaya, Thailand|3r
Angkor Wat|Siem Reap, Kambodscha|1h
Bayon|Angkor, Kambodscha|2h
Pha That Luang|Vientiane, Laos|3h
Kuang Si Falls|Luang Prabang, Laos|3w
Golden Bridge (Vietnam)|Da Nang, Vietnam|1m
Turtle Tower|Hanoi, Vietnam|3s
Batu Caves|Batu Caves, Malaysia|1h
Marina Bay Sands|Singapur|1m
Merlion|Singapur|1s
Gardens by the Bay|Singapur|1m
Borobudur|Java, Indonesien|1h
Mount Bromo|Java, Indonesien|2b
Pura Ulun Danu Bratan|Bali, Indonesien|1h
Tanah Lot|Bali, Indonesien|1h
Kelimutu|Flores, Indonesien|3b
Prambanan|Java, Indonesien|2h
Banaue Rice Terraces|Luzon, Philippinen|2d
Mayon|Luzon, Philippinen|3b
Omar Ali Saifuddien Mosque|Bandar Seri Begawan, Brunei|3i
Great Wall of China|Badaling, China|1g
Forbidden City|Peking, China|1g
Temple of Heaven|Peking, China|1h
Terracotta Army|Xi'an, China|1r
Oriental Pearl Tower|Shanghai, China|1m
Li River|Guilin, China|1w
Leshan Giant Buddha|Leshan, China|2h
Zhangjiajie National Forest Park|Zhangjiajie, China|2c
Hanging Temple|Shanxi, China|3h
Longji Rice Terraces|Longsheng, China|3d
CCTV Headquarters|Peking, China|2m
Tian Tan Buddha|Hongkong|2h
Ruins of Saint Paul's|Macau|3t
Yehliu|Neu-Taipeh, Taiwan|3k
Mount Fuji|Honshū, Japan|1b
Fushimi Inari-taisha|Kyoto, Japan|1h
Kinkaku-ji|Kyoto, Japan|1h
Shibuya Crossing|Tokio, Japan|1s
Tokyo Tower|Tokio, Japan|1m
Sensō-ji|Tokio, Japan|1h
Itsukushima Shrine|Miyajima, Japan|1h
Himeji Castle|Himeji, Japan|1g
Osaka Castle|Osaka, Japan|1g
Hiroshima Peace Memorial|Hiroshima, Japan|1s
Kōtoku-in|Kamakura, Japan|1h
Jigokudani Monkey Park|Nagano, Japan|2w
Gyeongbokgung|Seoul, Südkorea|1g
Seongsan Ilchulbong|Jeju, Südkorea|3k
Ryugyong Hotel|Pjöngjang, Nordkorea|2m
Arch of Triumph (Pyongyang)|Pjöngjang, Nordkorea|3s
Equestrian statue of Genghis Khan|Ulaanbaatar, Mongolei|2s
Great Pyramid of Giza|Gizeh, Ägypten|1r
Great Sphinx of Giza|Gizeh, Ägypten|1r
Abu Simbel|Abu Simbel, Ägypten|1r
Karnak|Luxor, Ägypten|1r
Koutoubia Mosque|Marrakesch, Marokko|2i
Jemaa el-Fnaa|Marrakesch, Marokko|1s
Aït Benhaddou|Aït-Ben-Haddou, Marokko|1d
Erg Chebbi|Merzouga, Marokko|1c
Amphitheatre of El Jem|El Djem, Tunesien|3r
Great Mosque of Kairouan|Kairouan, Tunesien|3i
Leptis Magna|Leptis Magna, Libyen|3r
Church of Saint George, Lalibela|Lalibela, Äthiopien|2t
Dallol (hydrothermal system)|Danakil, Äthiopien|3c
Mount Kilimanjaro|Kilimandscharo, Tansania|1b
Stone Town|Sansibar, Tansania|2d
Nairobi|Nairobi, Kenia|2s
Victoria Falls|Victoriafälle, Simbabwe|1w
Great Zimbabwe|Masvingo, Simbabwe|3r
Okavango Delta|Okavangodelta, Botswana|2w
Table Mountain|Kapstadt, Südafrika|1b
Bo-Kaap|Kapstadt, Südafrika|1d
Cape of Good Hope|Kap der Guten Hoffnung, Südafrika|1k
Blyde River Canyon|Mpumalanga, Südafrika|3c
Sossusvlei|Namib-Wüste, Namibia|1c
Fish River Canyon|Fish River Canyon, Namibia|3c
Kolmanskop|Lüderitz, Namibia|3d
Anse Source d'Argent|La Digue, Seychellen|1k
Le Morne Brabant|Mauritius|2k
Tsingy de Bemaraha Strict Nature Reserve|Tsingy de Bemaraha, Madagaskar|3c
Statue of Liberty|New York, USA|1s
Times Square|New York, USA|1s
Empire State Building|New York, USA|1m
Brooklyn Bridge|New York, USA|1m
Flatiron Building|New York, USA|1s
United States Capitol|Washington, USA|1s
White House|Washington, USA|1s
Lincoln Memorial|Washington, USA|1s
Golden Gate Bridge|San Francisco, USA|1m
Alcatraz Island|San Francisco, USA|1k
Hollywood Sign|Los Angeles, USA|1s
Las Vegas Strip|Las Vegas, USA|1s
Space Needle|Seattle, USA|1m
Gateway Arch|St. Louis, USA|1m
Mount Rushmore|South Dakota, USA|1c
Grand Canyon|Arizona, USA|1c
Monument Valley|Utah, USA|1c
Antelope Canyon|Arizona, USA|1c
Delicate Arch|Utah, USA|1c
Bryce Canyon National Park|Utah, USA|1c
Grand Prismatic Spring|Yellowstone, USA|1w
Old Faithful|Yellowstone, USA|1w
Half Dome|Yosemite, USA|1b
Denali|Alaska, USA|1b
Nā Pali Coast State Park|Hawaii, USA|2k
Kīlauea|Hawaii, USA|1b
Ocean Drive (South Beach)|Miami, USA|1s
French Quarter|New Orleans, USA|1s
Alamo Mission|San Antonio, USA|2t
Mackinac Bridge|Michigan, USA|3m
Crater Lake|Oregon, USA|3w
Devils Tower|Wyoming, USA|1c
Niagara Falls|Niagarafälle, Kanada|1w
Château Frontenac|Québec, Kanada|1g
Lake Louise (Alberta)|Alberta, Kanada|1w
Habitat 67|Montreal, Kanada|3m
Peggy's Cove, Nova Scotia|Nova Scotia, Kanada|3k
Parliament Hill|Ottawa, Kanada|1s
Capilano Suspension Bridge|Vancouver, Kanada|2m
Ilulissat Icefjord|Ilulissat, Grönland|2w
Chichen Itza|Yucatán, Mexiko|1r
Tulum|Tulum, Mexiko|1r
Teotihuacan|Teotihuacán, Mexiko|1r
Palacio de Bellas Artes|Mexiko-Stadt, Mexiko|2s
Guanajuato City|Guanajuato, Mexiko|3s
Hierve el Agua|Oaxaca, Mexiko|3w
Tikal|Tikal, Guatemala|1r
Arenal Volcano|Arenal, Costa Rica|2b
El Capitolio|Havanna, Kuba|1s
Trinidad, Cuba|Trinidad, Kuba|2d
Pitons (Saint Lucia)|St. Lucia|3b
Willemstad|Willemstad, Curaçao|2s
Castillo San Felipe de Barajas|Cartagena, Kolumbien|3g
El Peñón de Guatapé|Guatapé, Kolumbien|2c
Las Lajas Shrine|Ipiales, Kolumbien|2t
Mount Roraima|Gran Sabana, Venezuela|2b
Cotopaxi|Anden, Ecuador|2b
Machu Picchu|Machu Picchu, Peru|1r
Vinicunca|Cusco, Peru|1b
Huacachina|Ica, Peru|2c
Plaza de Armas (Cusco)|Cusco, Peru|2s
Salar de Uyuni|Uyuni, Bolivien|1c
Christ the Redeemer (statue)|Rio de Janeiro, Brasilien|1s
Sugarloaf Mountain|Rio de Janeiro, Brasilien|1b
Copacabana, Rio de Janeiro|Rio de Janeiro, Brasilien|1k
Iguazu Falls|Iguazú, Argentinien|1w
Cathedral of Brasília|Brasília, Brasilien|2t
Amazon Theatre|Manaus, Brasilien|3s
Niterói Contemporary Art Museum|Niterói, Brasilien|3m
Obelisco de Buenos Aires|Buenos Aires, Argentinien|1s
Caminito|Buenos Aires, Argentinien|2s
Perito Moreno Glacier|Patagonien, Argentinien|1w
Les Éclaireurs Lighthouse|Ushuaia, Argentinien|3k
Moai|Osterinsel, Chile|1r
Valle de la Luna (Chile)|Atacama-Wüste, Chile|2c
La Mano de Punta del Este|Punta del Este, Uruguay|3k
Sydney Opera House|Sydney, Australien|1m
Sydney Harbour Bridge|Sydney, Australien|1m
Uluru|Northern Territory, Australien|1c
Great Barrier Reef|Queensland, Australien|2k
Flinders Street railway station|Melbourne, Australien|2s
Lake Hillier|Westaustralien, Australien|2w
Wave Rock|Westaustralien, Australien|3c
Three Sisters (Australia)|Blue Mountains, Australien|2c
The Pinnacles (Western Australia)|Westaustralien, Australien|3c
Whitehaven Beach|Whitsunday Islands, Australien|2k
Hobbiton Movie Set|Matamata, Neuseeland|1d
Milford Sound|Fiordland, Neuseeland|1w
Sky Tower (Auckland)|Auckland, Neuseeland|1m
Aoraki / Mount Cook|Südalpen, Neuseeland|2b
Moeraki Boulders|Otago, Neuseeland|2k
Wai-O-Tapu|Rotorua, Neuseeland|3w
Bora Bora|Bora Bora, Französisch-Polynesien|1k
Rock Islands|Palau|3k
de:Brandenburger Tor|Berlin, Berlin|1s
de:Reichstagsgebäude|Berlin, Berlin|1s
de:Berliner Dom|Berlin, Berlin|1t
de:East Side Gallery|Berlin, Berlin|1s
de:Oberbaumbrücke|Berlin, Berlin|1m
de:Kölner Dom|Köln, Nordrhein-Westfalen|1t
de:Schloss Neuschwanstein|Füssen, Bayern|1g
de:Schloss Linderhof|Ettal, Bayern|2g
de:Frauenkirche (München)|München, Bayern|1t
de:Neues Rathaus (München)|München, Bayern|1s
de:Olympiapark (München)|München, Bayern|1m
de:Elbphilharmonie|Hamburg, Hamburg|1m
de:Speicherstadt|Hamburg, Hamburg|1s
de:Hamburger Rathaus|Hamburg, Hamburg|1s
de:Chilehaus|Hamburg, Hamburg|3s
de:Frauenkirche (Dresden)|Dresden, Sachsen|1t
de:Zwinger (Dresden)|Dresden, Sachsen|1g
de:Semperoper|Dresden, Sachsen|1s
de:Basteibrücke|Sächsische Schweiz, Sachsen|1c
de:Festung Königstein|Sächsische Schweiz, Sachsen|1g
de:Schloss Moritzburg (Sachsen)|Moritzburg, Sachsen|1g
de:Albrechtsburg|Meißen, Sachsen|3g
de:Göltzschtalbrücke|Vogtland, Sachsen|2m
de:Völkerschlachtdenkmal|Leipzig, Sachsen|1s
de:Altes Rathaus (Leipzig)|Leipzig, Sachsen|2s
de:Holstentor|Lübeck, Schleswig-Holstein|1s
de:Lange Anna|Helgoland, Schleswig-Holstein|1k
de:Rendsburger Hochbrücke|Rendsburg, Schleswig-Holstein|3m
de:Marine-Ehrenmal Laboe|Laboe, Schleswig-Holstein|3s
de:Schloss Sanssouci|Potsdam, Brandenburg|1g
de:Holländisches Viertel|Potsdam, Brandenburg|3d
de:Kloster Chorin|Chorin, Brandenburg|3t
de:Königsstuhl (Rügen)|Rügen, Mecklenburg-Vorpommern|1k
de:Seebrücke Sellin|Rügen, Mecklenburg-Vorpommern|1k
de:Seebrücke Ahlbeck|Usedom, Mecklenburg-Vorpommern|1k
de:Doberaner Münster|Bad Doberan, Mecklenburg-Vorpommern|3t
de:Wassertor (Wismar)|Wismar, Mecklenburg-Vorpommern|3s
de:Leuchtturm Warnemünde|Warnemünde, Mecklenburg-Vorpommern|1k
de:Pilsumer Leuchtturm|Ostfriesland, Niedersachsen|1k
de:Kaiserpfalz Goslar|Goslar, Niedersachsen|2g
de:Neues Rathaus (Hannover)|Hannover, Niedersachsen|1s
de:Celler Schloss|Celle, Niedersachsen|3g
de:Schloss Marienburg (Pattensen)|Pattensen, Niedersachsen|2g
de:Michaeliskirche (Hildesheim)|Hildesheim, Niedersachsen|3t
de:Brocken|Harz, Sachsen-Anhalt|1b
de:Magdeburger Dom|Magdeburg, Sachsen-Anhalt|2t
de:Schloss Wernigerode|Wernigerode, Sachsen-Anhalt|1g
de:Bauhaus Dessau|Dessau, Sachsen-Anhalt|1m
de:Schlosskirche (Lutherstadt Wittenberg)|Wittenberg, Sachsen-Anhalt|1t
de:Krämerbrücke|Erfurt, Thüringen|1s
de:Erfurter Dom|Erfurt, Thüringen|1t
de:Wartburg|Eisenach, Thüringen|1g
de:Kyffhäuserdenkmal|Kyffhäuser, Thüringen|3s
de:Leuchtenburg (Seitenroda)|Seitenroda, Thüringen|3g
de:Römerberg (Frankfurt am Main)|Frankfurt, Hessen|1s
de:Commerzbank Tower|Frankfurt, Hessen|1m
de:Herkules (Kassel)|Kassel, Hessen|1s
de:Hochzeitsturm|Darmstadt, Hessen|3m
de:Porta Nigra|Trier, Rheinland-Pfalz|1r
de:Burg Cochem|Cochem, Rheinland-Pfalz|1g
de:Loreley|Mittelrheintal, Rheinland-Pfalz|1b
de:Pfalzgrafenstein|Kaub, Rheinland-Pfalz|2g
de:Speyerer Dom|Speyer, Rheinland-Pfalz|1t
de:Hambacher Schloss|Neustadt, Rheinland-Pfalz|2g
de:Völklinger Hütte|Völklingen, Saarland|2m
de:Heidelberger Schloss|Heidelberg, Baden-Württemberg|1g
de:Burg Hohenzollern|Zollernalb, Baden-Württemberg|1g
de:Ulmer Münster|Ulm, Baden-Württemberg|1t
de:Schloss Lichtenstein (Württemberg)|Schwäbische Alb, Baden-Württemberg|2g
de:Hölderlinturm|Tübingen, Baden-Württemberg|3s
de:Triberger Wasserfälle|Schwarzwald, Baden-Württemberg|1w
de:Karlsruher Schloss|Karlsruhe, Baden-Württemberg|3g
de:Zeche Zollverein|Essen, Nordrhein-Westfalen|1m
de:Wuppertaler Schwebebahn|Wuppertal, Nordrhein-Westfalen|1m
de:Schloss Drachenburg|Königswinter, Nordrhein-Westfalen|2g
de:Hermannsdenkmal|Detmold, Nordrhein-Westfalen|1s
de:Aachener Dom|Aachen, Nordrhein-Westfalen|1t
de:Tetraeder (Bottrop)|Bottrop, Nordrhein-Westfalen|3m
de:Tiger and Turtle – Magic Mountain|Duisburg, Nordrhein-Westfalen|2m
de:Gasometer Oberhausen|Oberhausen, Nordrhein-Westfalen|2m
de:Zugspitze|Garmisch-Partenkirchen, Bayern|1b
de:Eibsee|Grainau, Bayern|2w
de:Nürnberger Burg|Nürnberg, Bayern|1g
de:Altes Rathaus (Bamberg)|Bamberg, Bayern|1s
de:Festung Marienberg|Würzburg, Bayern|1g
de:Wieskirche|Steingaden, Bayern|2t
de:Partnachklamm|Garmisch-Partenkirchen, Bayern|3w
de:Kloster Weltenburg|Kelheim, Bayern|3t
de:Fuggerei|Augsburg, Bayern|3d
de:Schloss Mespelbrunn|Spessart, Bayern|3g
`.trim().split('\n');
// Fragen aus den festen Spielen: Spiel, Nummer, Stufe, Thema
const FESTE = [["welt1",0,1,"b"],["welt1",1,1,"d"],["welt1",2,1,"c"],["welt1",3,1,"c"],["welt1",4,2,"k"],["welt1",5,2,"k"],["welt1",6,1,"c"],["welt1",7,2,"d"],["welt1",8,2,"h"],["welt1",9,3,"d"],["welt2",0,2,"c"],["welt2",1,1,"k"],["welt2",2,1,"k"],["welt2",3,2,"i"],["welt2",4,3,"d"],["welt2",5,3,"k"],["welt2",6,2,"i"],["welt2",7,2,"r"],["welt2",8,2,"c"],["welt2",9,1,"c"],["deutschland",0,1,"g"],["deutschland",1,2,"c"],["deutschland",2,1,"k"],["deutschland",3,2,"m"],["deutschland",4,1,"w"],["deutschland",5,2,"d"],["deutschland",6,1,"g"],["deutschland",7,2,"m"],["deutschland",8,2,"w"],["deutschland",9,1,"t"]];
const REGIONEN = {"Nordeuropa": ["Dänemark", "Schweden", "Norwegen", "Finnland", "Island", "Estland", "Lettland", "Litauen", "Grönland"], "Westeuropa": ["Frankreich", "Großbritannien", "Irland", "Belgien", "Niederlande", "Schweiz", "Österreich", "Liechtenstein", "Monaco"], "Südeuropa": ["Italien", "Vatikanstadt", "Spanien", "Portugal", "Griechenland", "Malta", "Zypern", "Türkei"], "Osteuropa": ["Polen", "Tschechien", "Slowakei", "Ungarn", "Slowenien", "Kroatien", "Bosnien und Herzegowina", "Montenegro", "Serbien", "Albanien", "Nordmazedonien", "Rumänien", "Bulgarien", "Ukraine", "Russland"], "Orient": ["Aserbaidschan", "Georgien", "Armenien", "Jordanien", "Libanon", "Vereinigte Arabische Emirate", "Katar", "Oman", "Saudi-Arabien", "Iran", "Jemen", "Kasachstan", "Turkmenistan", "Usbekistan", "Ägypten", "Marokko", "Tunesien", "Libyen"], "Südasien": ["Pakistan", "Indien", "Nepal", "Bhutan", "Sri Lanka", "Malediven"], "Südostasien": ["Myanmar", "Thailand", "Kambodscha", "Laos", "Vietnam", "Malaysia", "Singapur", "Indonesien", "Philippinen", "Brunei"], "Ostasien": ["China", "Hongkong", "Macau", "Taiwan", "Japan", "Südkorea", "Nordkorea", "Mongolei"], "Afrika": ["Äthiopien", "Tansania", "Kenia", "Simbabwe", "Botswana", "Südafrika", "Namibia", "Senegal", "Seychellen", "Mauritius", "Madagaskar", "Mali"], "Nordamerika": ["USA", "Kanada"], "Lateinamerika": ["Mexiko", "Guatemala", "Belize", "Costa Rica", "Kuba", "St. Lucia", "Curaçao", "Kolumbien", "Venezuela", "Ecuador", "Peru", "Bolivien", "Brasilien", "Argentinien", "Chile", "Uruguay"], "Ozeanien": ["Australien", "Neuseeland", "Französisch-Polynesien", "Palau"]};
