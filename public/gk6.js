/* Sainik School Class 6: General Knowledge facts, one block for each subject. The format is explained at the top of topics.js.
   The topic "Literary and Cultural Awards" names recent winners, so check it every year.
   SYLLABUS at the end joins the blocks into the 22 topics of the AISSEE-2027 information bulletin, Appendix II. */
(function (root, f) { if (typeof module === 'object' && module.exports) module.exports = f(require('./topics.js').read); else root.GK6 = f(root.Topics.read); })(typeof self !== 'undefined' ? self : this, read => {
const blocks = read(`
# Scientific Devices Used in Daily Life
? What is a {} used for? | Which device is used for {}? | Match each device with its use.
thermometer|measuring temperature
barometer|measuring air pressure
telescope|seeing stars and planets
microscope|seeing very tiny things
stethoscope|hearing heartbeats
compass|finding directions
seismograph|recording earthquakes
rain gauge|measuring rainfall
speedometer|showing the speed of a vehicle
periscope|seeing above water from a submarine
? Who uses a {} most often at work? | Which device does a {} use most often? |
stethoscope|doctor
telescope|astronomer
hand lens for tiny watch parts|watch repairer
weighing balance|grocer
measuring tape|tailor
+ A clinical thermometer measures the temperature of the human body. | Normal body temperature is about 37 °C.
+ The needle of a compass points north and south. | The needle is a small magnet.
+ An electric bulb changes electrical energy into light. | It also gives out some heat.
- A barometer measures the length of a room. | A barometer measures air pressure. A measuring tape measures length.
- A microscope is used to look at distant stars. | A telescope is used for distant stars. A microscope shows tiny things.
+ An odometer shows the distance a vehicle has travelled. | The speedometer shows its speed.
- A rain gauge measures the speed of wind. | An anemometer measures wind speed. A rain gauge measures rainfall.
+ A refrigerator keeps food fresh by keeping it cold. | Germs grow slowly in the cold.

# Icons and Symbols of India
? What is the national {} of India? | Which national symbol of India is the {}? | Match each national symbol of India with its name.
animal|Bengal tiger
bird|Indian peacock
flower|lotus
tree|banyan
fruit|mango
aquatic animal|river dolphin
river|Ganga
heritage animal|elephant
? What does the {} on the national flag stand for? | |
saffron band|courage and sacrifice|Saffron stands for strength, courage and sacrifice.
white band|peace and truth|The white band stands for peace and truth.
green band|growth of the land|Green stands for fertility, growth and the goodness of the land.
wheel in the middle|movement and law|The Ashoka Chakra stands for the wheel of law and for moving forward.
? Who {}? | |
wrote the national anthem|Rabindranath Tagore|Jana Gana Mana was written by Rabindranath Tagore.
wrote the national song|Bankim Chandra Chatterjee|Vande Mataram was written by Bankim Chandra Chatterjee.
designed the flag on which the national flag is based|Pingali Venkayya|Pingali Venkayya designed the flag from which our flag was made.
built the pillar from which the national emblem is taken|Ashoka|The emblem is taken from Ashoka's Lion Capital at Sarnath.
+ The Ashoka Chakra on the national flag has 24 spokes. | The wheel is navy blue.
+ The national emblem is taken from the Lion Capital at Sarnath. | It was put up by Emperor Ashoka.
+ The words Satyameva Jayate are written below the national emblem. | They mean "Truth alone triumphs".
+ The full national anthem takes about 52 seconds to sing. | A short version takes about 20 seconds.
- The national flag is three times as long as it is wide. | The length and width are in the ratio 3:2.
- The national song of India is Jana Gana Mana. | Jana Gana Mana is the national anthem. The national song is Vande Mataram.
- The green band is at the top of the national flag. | Saffron is at the top, white in the middle and green at the bottom.

# Major Religions of India
? What is the holy book of {}? | Which religion has the {} as its holy book? | Match each religion with its holy book.
Islam|Quran
Christianity|Bible
Sikhism|Guru Granth Sahib
Buddhism|Tripitaka
Jainism|Agamas
Zoroastrianism (Parsi religion)|Avesta
? What is the place of worship in {} called? | In which religion is the place of worship called a {}? | Match each religion with its place of worship.
Islam|mosque
Christianity|church
Sikhism|gurudwara
Judaism|synagogue
Zoroastrianism (Parsi religion)|fire temple
? With which religion is {} linked as the founder or a great teacher? | | Match each teacher with the religion.
Guru Nanak Dev|Sikhism|Guru Nanak Dev was the first Guru of the Sikhs.
Gautama Buddha|Buddhism|Buddhism follows the teachings of Gautama Buddha.
Mahavira|Jainism|Mahavira was the 24th Tirthankara of the Jains.
Jesus Christ|Christianity|Christianity follows the teachings of Jesus Christ.
Prophet Muhammad|Islam|Islam follows the teachings of Prophet Muhammad.
Zarathustra|Zoroastrianism|The Parsis follow the teachings of Zarathustra.
? What is {} known for? | |
Lumbini|the birthplace of Gautama Buddha|Lumbini is in Nepal.
Bodh Gaya|the place where Buddha gained enlightenment|Bodh Gaya is in Bihar.
Sarnath|the place of Buddha's first sermon|Sarnath is near Varanasi.
Nankana Sahib|the birthplace of Guru Nanak Dev|Nankana Sahib is now in Pakistan.
+ Ahimsa, or not hurting any living being, is a main idea of Jainism. | Mahavira taught ahimsa.
+ The Golden Temple is in Amritsar. | It is a holy place of the Sikhs.
+ The Vedas are among the oldest holy books of Hinduism. | There are four Vedas.
- There are five Vedas. | There are four: Rigveda, Yajurveda, Samaveda and Atharvaveda.
- Gautama Buddha was the first Guru of the Sikhs. | Guru Nanak Dev was the first Guru of the Sikhs.
+ There were ten Sikh Gurus, and the last was Guru Gobind Singh. | After him, the Guru Granth Sahib became the Guru.
- Langar is a prayer book. | Langar is the free community meal served in a gurudwara.

# Art and Culture: Music and Dance
? To which state does the classical dance {} belong? | Which classical dance belongs to {}? | Match each classical dance with its state.
Bharatanatyam|Tamil Nadu
Kathakali|Kerala
Kuchipudi|Andhra Pradesh
Odissi|Odisha
Manipuri|Manipur
Sattriya|Assam
? To which state does the folk dance {} belong? | Which folk dance belongs to {}? | Match each folk dance with its state.
Garba|Gujarat
Bhangra|Punjab
Bihu|Assam
Ghoomar|Rajasthan
Lavani|Maharashtra
Yakshagana|Karnataka
? Which instrument is {} famous for playing? | Who is famous for playing the {}? | Match each musician with the instrument.
Pandit Ravi Shankar|sitar
Ustad Bismillah Khan|shehnai
Ustad Zakir Hussain|tabla
Pandit Hariprasad Chaurasia|flute
Pandit Shivkumar Sharma|santoor
Ustad Amjad Ali Khan|sarod
? In which field did {} become famous? | |
Lata Mangeshkar|singing|She sang in many Indian languages.
Birju Maharaj|Kathak dance|Pandit Birju Maharaj was a great Kathak dancer.
Raja Ravi Varma|painting|He painted scenes from Indian epics.
Satyajit Ray|film making|He made Pather Panchali.
+ Carnatic music belongs mainly to south India. | Hindustani music belongs mainly to north India.
+ The tabla is played with the hands. | It is a pair of small drums.
+ M. S. Subbulakshmi was a famous Carnatic singer. | She received the Bharat Ratna in 1998.
- The flute is a string instrument. | The flute is a wind instrument. Air is blown into it.
- Kathakali is a folk dance of Punjab. | Kathakali is a classical dance of Kerala.
- The sitar is played by blowing air into it. | The sitar has strings, which are plucked.
+ Kathak is a classical dance of north India. | It is known for its fast footwork and spins.

# Defence Forces
? Which Navy rank is equal to {} in the Army? | Which Army rank is equal to {} in the Navy? | Match each Army rank with the equal Navy rank.
General|Admiral
Lieutenant General|Vice Admiral
Major General|Rear Admiral
Brigadier|Commodore
Major|Lieutenant Commander
? Which Air Force rank is equal to {} in the Army? | Which Army rank is equal to {} in the Air Force? | Match each Army rank with the equal Air Force rank.
General|Air Chief Marshal
Lieutenant General|Air Marshal
Major General|Air Vice Marshal
Brigadier|Air Commodore
Colonel|Group Captain
Major|Squadron Leader
?* What is {}? | | | A satellite, A radar
Agni|A missile|Agni is a surface-to-surface missile made in India.
BrahMos|A missile|BrahMos is a fast cruise missile made by India and Russia together.
Tejas|A fighter aircraft|Tejas is a light fighter aircraft made in India.
Rafale|A fighter aircraft|Rafale is a fighter aircraft from France.
INS Vikrant|A warship|INS Vikrant is an aircraft carrier built in India.
Arjun|A battle tank|Arjun is a main battle tank made in India.
? On which date is {} celebrated? | Which day is celebrated on {}? | Match each day with its date.
Army Day|15 January
Navy Day|4 December
Air Force Day|8 October
Kargil Vijay Diwas|26 July
+ The President of India is the Supreme Commander of the armed forces. | The armed forces are the Army, the Navy and the Air Force.
+ The Param Vir Chakra is India's highest award for bravery in war. | It is given for the greatest courage before the enemy.
+ The National Defence Academy is at Khadakwasla, near Pune. | Cadets of all three services train there.
- INS Vikrant is a fighter aircraft. | INS Vikrant is an aircraft carrier, which is a ship.
- The highest rank in the Indian Navy today is General. | In the Navy it is Admiral. General is an Army rank.
+ Dr A. P. J. Abdul Kalam is called the Missile Man of India. | He helped to make missiles such as Agni and Prithvi.
- The Ashoka Chakra is given only for bravery in war. | The Ashoka Chakra is India's highest award for bravery in peace time.

# Sports and Games
? With which game is the {} linked? | Which trophy is linked with {}? | Match each trophy with its game.
Ranji Trophy|cricket
Santosh Trophy|football
Davis Cup|tennis
Thomas Cup|badminton
Aga Khan Cup|hockey
? How many players of one team are on the field or court in {}? | |
cricket|11
kabaddi|7
basketball|5
volleyball|6
kho-kho|9
? With which game is the word "{}" linked? | Which word is linked with {}? | Match each word with its game.
googly|cricket
checkmate|chess
smash and shuttle|badminton
free throw|basketball
raid|kabaddi
bullseye|archery
butterfly stroke|swimming
? In which sport did {} become famous? | Who became famous in {}? | Match each player with the sport.
Major Dhyan Chand|hockey
Milkha Singh|running
P. V. Sindhu|badminton
Mary Kom|boxing
Viswanathan Anand|chess
Sachin Tendulkar|cricket
Sania Mirza|tennis
Neeraj Chopra|javelin throw
+ National Sports Day is on 29 August. | It is the birthday of Major Dhyan Chand.
+ The Olympic flag has five rings. | They stand for the five parts of the world joined by the Games.
+ The Summer Olympic Games are held every four years. | The Games of 2020 were held in 2021 because of COVID-19.
+ Neeraj Chopra won an Olympic gold medal in javelin throw. | He won it at the Tokyo Games.
- A cricket team has nine players on the field. | A cricket team has eleven players on the field.
- The Olympic flag has seven rings. | It has five rings: blue, yellow, black, green and red.
- The Santosh Trophy is given in cricket. | The Santosh Trophy is a football competition.

# Super Senses of Plants and Animals
? Which animal {}? | |
finds its way in the dark with sound|bat|Bats send out sounds and listen to the echo.
can follow a smell better than people and helps the police|dog|Police dogs find people by their smell.
finds a smell on the ground with its tongue|snake|A snake picks up smells with its tongue. It has no outer ears.
finds food by following a smell trail left by others|ant|Ants leave a smell on the ground for others to follow.
sleeps upside down on trees and looks like a bear|sloth|A sloth spends most of its life hanging from trees.
can turn its head very far round to look behind|owl|An owl cannot move its eyes, so it turns its head.
? Which sense does a {} use most to find its prey or its way? | |
vulture searching from high in the sky|sight|Eagles, kites and vultures see much farther than people.
bat flying at night|hearing|A bat listens to the echo of its own sound.
mosquito looking for a sleeping person|smell|A mosquito finds us by the smell and the heat of our body.
earthworm in dark soil|touch|An earthworm feels movement in the soil through its skin.
? What does a {} do? | |
touch-me-not plant|folds its leaves when touched|Its other name is chhui-mui or Mimosa.
sunflower bud|turns towards the Sun|Young sunflowers follow the Sun through the day.
root|grows down towards water|Roots grow towards water and away from light.
shoot|grows up towards light|Stems bend towards the light.
Venus flytrap|closes its leaves on insects|It feels the insect with tiny hairs.
+ Animals such as dogs can hear sounds that people cannot hear. | Dogs hear higher sounds than we do.
+ Most birds have eyes on the sides of the head. | They can look at two things at a time.
+ Elephants use very low sounds to call each other over long distances. | People cannot hear some of these sounds.
- Snakes have large ears outside the body. | Snakes have no outer ears. They feel movements through the ground.
- A plant cannot sense light. | Shoots bend towards light.
- Tigers see worse than people at night. | A tiger sees about six times better at night than people do.
+ A tiger marks its area with its smell. | Other tigers know from the smell that the area is taken.

# Animals and Human Beings
? What do we mainly get from {}? | Which animal gives us {}? | Match each animal with what it gives us.
honeybees|honey
silkworms|silk
sheep|wool
hens|eggs
cows|milk
? What is the work of a {}? | Who is known for {}? | Match each word with its meaning.
snake charmer|playing the been before snakes
vet|treating sick animals
shepherd|looking after sheep
beekeeper|keeping bees for honey
mahout|looking after an elephant
jockey|riding horses in races
? In which state is {}? | Which park or sanctuary is in {}? | Match each park with its state.
Jim Corbett National Park|Uttarakhand
Kaziranga National Park|Assam
Gir National Park|Gujarat
Kanha National Park|Madhya Pradesh
Ranthambore National Park|Rajasthan
Periyar National Park|Kerala
+ Hunting wild animals is against the law in India. | The Wildlife Protection Act was passed in 1972.
+ Camels help people to travel in the desert. | A camel can walk on sand and go without water for days.
+ Project Tiger was started in 1973. | It was started to save tigers.
- Asiatic lions live in the wild in Kaziranga. | In India they live in Gir, in Gujarat. Kaziranga is known for the one-horned rhinoceros.
- Wool is made from the cocoon of the silkworm. | The cocoon gives silk. Wool comes from animals such as sheep.
+ Bullocks are used to plough fields in some villages. | Farmers also use tractors.
- All snakes are poisonous. | Only a few snakes in India are poisonous, such as the cobra and the krait.

# Taste and Digestion
? What is the taste of {}? | |
lemon|sour
sugar|sweet
bitter gourd|bitter
common salt|salty
? What is the work of the {}? | Which part of the body does this work: {}? | Match each part of the body with its work.
teeth|breaking food into small pieces
saliva|making food wet and starting its digestion
food pipe|carrying food to the stomach
stomach|churning food with juices
small intestine|taking in the useful part of food
large intestine|taking back water from the waste
? What do we mainly get from {}? | |
rice and wheat|energy|They are rich in carbohydrates.
pulses and eggs|material for growth|They are rich in protein.
fruits and vegetables|vitamins and minerals|They protect us from illness.
butter and oil|fats|Fats give a lot of energy.
? Which disease can a lack of {} cause? | A lack of what causes {}? | Match what is missing with the disease.
iron|anaemia
vitamin C|scurvy
vitamin D|rickets
vitamin A|night blindness
iodine|goitre
+ The digestion of food begins in the mouth. | Saliva begins to digest starch.
+ Roti tastes sweet when it is chewed for a long time. | Saliva changes some of its starch into sugar.
+ ORS is given to a person who has vomiting and loose motions. | It gives back the water, salt and sugar that the body has lost.
+ An adult has 32 permanent teeth. | Children have 20 milk teeth.
- Food is digested only in the stomach. | Digestion begins in the mouth and is completed in the small intestine.
- We taste food with our nose. | We taste with the tongue, but the smell helps.
- Children do not need protein. | Children need protein to grow.

# Cooking and Preserving Food
? How is {} usually cooked? | |
idli|by steaming
puri|by deep frying
bread or cake|by baking
papad on a flame|by roasting
rice for a meal|by boiling
? How is {} mostly preserved? | |
mango pickle|with salt and oil
jam|with sugar
papad|by drying in the sun
milk in packets|by heating and cooling it quickly|This is called pasteurisation.
frozen peas|by keeping them very cold
? In which state is {} a famous dish? | Which dish is famous in {}? | Match each dish with its state.
dhokla|Gujarat
litti chokha|Bihar
dal baati|Rajasthan
puttu|Kerala
vada pav|Maharashtra
rasgulla made with chhena|West Bengal
+ Food spoils faster in summer than in winter. | Germs grow faster when it is warm and damp.
+ Drying keeps food safe because germs need water to grow. | Papad and dry fish are kept in this way.
+ Glass jars for pickle are dried in the sun first. | Water left in the jar can spoil the pickle.
+ A pressure cooker cooks food faster. | The steam inside makes the water hotter than usual.
- Boiled rice can be kept outside for a week in summer. | Cooked rice spoils in a day or so in hot weather.
- Sugar makes jam spoil quickly. | A lot of sugar keeps the jam from spoiling.
- We should buy a food packet after its expiry date. | Food is not safe after that date.
+ Aam papad is made by drying mango pulp in the sun. | Jaggery or sugar is mixed with the pulp.

# Germination and Seed Dispersal
? How are the seeds of {} mainly spread? | | Match each plant with the way its seeds are mainly spread. |
cotton|by wind|The seeds have light hair and float in the air.
coconut|by water|The fruit floats because of its fibre.
Xanthium|by sticking to animals|Its hooks hold on to fur and clothes.
balsam|by bursting of the fruit|The ripe fruit bursts and throws out the seeds.
mango|by people and animals that eat the fruit|They eat the fruit and drop the seed.
? What is the work of the {}? | Which part does this work: {}? | Match each part with its work.
seed coat|protecting the seed
cotyledon|storing food for the baby plant
root|taking in water from the soil
leaf|making food for the plant
flower|making fruits and seeds
? From which part does a new {} plant usually grow? | |
potato|the eye of the tuber
rose|a cut stem
bryophyllum|the edge of a leaf
gram|a seed
+ A seed needs water, air and the right warmth to germinate. | It does not need soil at first.
+ Velcro was made after looking at seeds that stick to clothes. | George de Mestral saw their tiny hooks.
+ Soaked gram seeds sprout faster than dry ones. | Water softens the seed coat and starts the growth.
+ The root usually comes out of a seed first. | The shoot comes after it.
- A seed kept in a dry box will germinate quickly. | It needs water to germinate.
- All seeds are spread by wind. | Seeds are also spread by water, animals and bursting fruits.
- Seeds spread so that all new plants grow in one place. | Seeds spread so that new plants get enough space, light and water.
+ The pitcher plant catches insects. | It grows in poor soil and gets food from the insects.

# Traditional Water Harvesting
? Where is the {} a traditional way of saving water? | | Match each water system with its place.
johad|Rajasthan|A johad is a small earthen dam that holds rainwater. Johads are well known in Alwar.
vav|Gujarat|A vav is a stepwell.
ahar-pyne|Bihar|Ahars are tanks and pynes are channels, used in south Bihar.
kul|Himachal Pradesh|A kul carries water from melting snow to the fields.
eri|Tamil Nadu|An eri is a village tank.
zing|Ladakh|A zing is a small tank for water from melting snow.
? What is a {}? | Which word means {}? | Match each word with its meaning.
stepwell|a well with steps down to the water
dam|a wall built across a river
canal|a channel that carries river water to fields
hand pump|a machine that draws water from the ground by hand
check dam|a small wall across a stream
+ Rainwater harvesting means collecting rainwater and using it later. | It can also be sent into the ground.
+ Ghadsisar is an old lake at Jaisalmer. | King Ghadsi had it made to collect rainwater.
+ Rani ki Vav is a stepwell in Patan, Gujarat. | It is a World Heritage Site.
+ Rainwater that soaks into the ground fills wells again. | Wells dry up when too much water is taken out.
- Stepwells were built to store grain. | They were built to store and reach water.
- Water harvesting makes wells dry up. | It helps the level of ground water to rise.
- Covering all the ground with cement helps rainwater to soak in. | Water cannot soak through cement, so it flows away.
+ Rajendra Singh is known as the Waterman of India. | He helped villages in Rajasthan to build johads.

# Experiments with Water
?* What happens to {} when it is put in water? | | | It turns into gas, It melts at once
an iron nail|It sinks|Iron is heavier than the same volume of water.
a dry wooden stick|It floats|Dry wood is lighter than the same volume of water.
an empty closed plastic bottle|It floats|It is full of air, so it is very light for its size.
a stone|It sinks|Stone is heavier than the same volume of water.
common salt|It dissolves|Salt mixes fully and cannot be seen.
sugar|It dissolves|Sugar mixes fully and the water tastes sweet.
? How can we separate {}? | |
sand from water|by letting it settle and filtering
salt from salt water|by letting the water evaporate
oil from water|by letting it float and taking it off the top
small stones from rice|by picking them out by hand
+ An egg that sinks in plain water can float in very salty water. | Salty water is heavier than plain water.
+ Oil floats on water. | Oil is lighter than the same volume of water.
+ It is easy to float in the Dead Sea. | Its water is very salty.
+ Sugar dissolves faster in hot water than in cold water. | Stirring also helps.
- Chalk powder dissolves fully in water. | It does not dissolve. It settles at the bottom.
- An iron ship sinks because iron is heavy. | A ship is hollow and full of air, so it floats.
- Water has a shape of its own. | Water takes the shape of the vessel.
+ Ice floats on water. | Ice is lighter than the same volume of water.

# Water Pollution and Microbial Diseases
? How does {} mainly spread? | |
malaria|by the bite of a female Anopheles mosquito
cholera|through dirty water and food
flu|through the air when a sick person coughs or sneezes
rabies|by the bite of an infected animal
? Which mosquito or insect spreads {}? | |
malaria|Anopheles mosquito
dengue|Aedes mosquito
plague|rat flea
germs from garbage to our food|housefly
?* What kind of germ causes {}? | | | Fungus, Worm
typhoid|Bacteria|Typhoid spreads through dirty water and food.
cholera|Bacteria|Cholera spreads through dirty water.
tuberculosis|Bacteria|Tuberculosis harms the lungs and spreads through the air.
the common cold|Virus|A cold is caused by a virus.
polio|Virus|Polio drops protect children from it.
dengue|Virus|It is carried by the Aedes mosquito.
malaria|Protozoa|The germ is called Plasmodium.
+ Boiling water kills most germs in it. | Boil it for some minutes and keep it covered.
+ Mosquitoes lay their eggs in still water. | We should not let water collect in pots and coolers.
+ Ronald Ross found that mosquitoes spread malaria. | He won the Nobel Prize for this work.
+ Waste from factories can make river water unsafe. | It may contain harmful chemicals.
- Clear water is always safe to drink. | Germs are too small to see, so clear water can also be unsafe.
- Malaria spreads by touching a sick person. | It spreads by the bite of a mosquito.
- Washing hands with soap does not stop germs. | Soap removes germs from our hands.
+ Chlorine is added to water to kill germs. | Water works use it before sending water to homes.

# Mountain Terrain and Lifestyle
? In which mountain range or hills is {}? | |
Mount Everest|Himalayas
Mount Abu|Aravalli Range
Ooty|Nilgiri Hills
Shillong|Khasi Hills
? What is the {} used for? | Which thing is used for {}? | Match each thing with its use on a mountain.
climbing rope|holding climbers together
ice axe|cutting steps in snow
sleeping bag|staying warm at night
oxygen cylinder|breathing at great heights
sunglasses|protecting eyes from bright snow
? Who was {}? | |
the first Indian woman to climb Mount Everest|Bachendri Pal|She reached the top in 1984.
the first person to reach the top of Everest with Edmund Hillary|Tenzing Norgay|They reached it on 29 May 1953.
the first woman with an artificial leg to climb Everest|Arunima Sinha|She reached the top in 2013.
the first woman to climb Everest twice|Santosh Yadav|She climbed it in 1992 and 1993.
+ The air gets thinner as we go higher up a mountain. | So it is harder to breathe there.
+ Farming on mountains is done on steps cut into the slope. | This is called terrace farming.
+ Houses in snowy places often have sloping roofs. | Snow slides off them.
+ Yaks give milk, wool and transport in Ladakh. | Yaks can live in very cold places.
- It gets hotter as we climb a mountain. | It gets colder as we go up.
- Ladakh gets very heavy rain. | Ladakh is a cold desert with very little rain.
- Kanchenjunga is the highest mountain in the world. | Mount Everest is the highest. Kanchenjunga is the third highest.
+ Pashmina shawls are made from the hair of a goat found in Ladakh. | The hair is very fine and warm.

# Historical Monuments
? Where is the {}? | Which monument is in {}? | Match each monument with its city.
Taj Mahal|Agra
Qutub Minar|Delhi
Charminar|Hyderabad
Hawa Mahal|Jaipur
Gateway of India|Mumbai
Golden Temple|Amritsar
Victoria Memorial|Kolkata
Gol Gumbaz|Bijapur (Vijayapura)
Sun Temple|Konark
? Who had the {} built? | Which monument was built by {}? | Match each monument with its builder.
Taj Mahal|Shah Jahan
Buland Darwaza|Akbar
Great Stupa at Sanchi|Ashoka
Charminar|Muhammad Quli Qutb Shah
Hawa Mahal|Sawai Pratap Singh
Brihadeeswara Temple at Thanjavur|Raja Raja Chola I
? In which state are the {}? | |
Ajanta Caves|Maharashtra
Khajuraho temples|Madhya Pradesh
ruins of Hampi|Karnataka
Shore Temple and rathas of Mahabalipuram|Tamil Nadu
ruins of Nalanda|Bihar
+ The Taj Mahal is made of white marble. | Shah Jahan built it in memory of Mumtaz Mahal.
+ The Red Fort in Delhi was built by Shah Jahan. | The Prime Minister hoists the flag there on 15 August.
+ The Qutub Minar was begun by Qutb-ud-din Aibak. | It was completed by Iltutmish.
+ India Gate in Delhi remembers Indian soldiers who died in war. | It was built after the First World War.
- The Golconda Fort is in Rajasthan. | The Golconda Fort is in Hyderabad, Telangana.
- The Sun Temple at Konark is in Gujarat. | Konark is in Odisha.
- The Ajanta Caves are famous for their tall minars. | They are famous for Buddhist paintings and carvings.

# Shape of the Earth and Gravitation
? What is {} called? | What is the meaning of {}? | Match each meaning with its word.
the pull of the Earth on things|gravity
the spinning of the Earth on its own axis|rotation
the movement of the Earth round the Sun|revolution
the path of a planet round the Sun|orbit
a small model of the Earth|globe
? What is caused by {}? | |
the Earth spinning on its axis|day and night
the tilted Earth moving round the Sun|seasons
the Earth coming between the Sun and the Moon|lunar eclipse
the Moon coming between the Sun and the Earth|solar eclipse
? How long does {} take? | |
one rotation of the Earth|about 24 hours
one revolution of the Earth|about 365¼ days
one trip of the Moon round the Earth|about 27 days
the light of the Sun on its way to the Earth|about 8 minutes
? Who was {}? | |
the first Indian to go into space|Rakesh Sharma|He went into space in 1984.
the first person to walk on the Moon|Neil Armstrong|He walked on the Moon in 1969.
the first person in space|Yuri Gagarin|He went into space in 1961.
the first woman born in India to go into space|Kalpana Chawla|She was born in Karnal, Haryana.
+ The Earth is round like a ball, slightly flat at the poles. | We can see this in photos taken from space.
+ Things fall to the ground because the Earth pulls them. | This pull is called gravity.
+ We weigh less on the Moon than on the Earth. | The pull of the Moon is about one sixth of the pull of the Earth.
- People on the other side of the Earth hang upside down and may fall off. | Everywhere on the Earth, "down" is towards the centre of the Earth.
- The Sun goes round the Earth once a day. | The Earth spins, so the Sun seems to move.
- The Moon has its own light. | The Moon shines because sunlight falls on it.
+ Astronauts float inside a spacecraft going round the Earth. | They fall around the Earth together with the spacecraft.

# Non-Renewable Energy: Fossil Fuels
?* What kind of energy source is {}? | | | Human-made, None of these
coal|Non-renewable|Coal takes millions of years to form.
petroleum|Non-renewable|Petroleum cannot be made again quickly.
natural gas|Non-renewable|Natural gas is a fossil fuel.
sunlight|Renewable|The Sun gives us energy every day.
wind|Renewable|Wind does not get used up.
flowing water|Renewable|Rain fills the rivers again.
? What is {} mainly used for? | Which fuel or product is used for {}? | Match each product with its use.
LPG|cooking at home
petrol|running cars and scooters
diesel|running trucks and tractors
coal|making electricity in thermal power plants
bitumen|making roads
wax|making candles
? What is the full form of {}? | |
LPG|Liquefied Petroleum Gas
CNG|Compressed Natural Gas
ONGC|Oil and Natural Gas Corporation
PNG in a kitchen|Piped Natural Gas
+ Coal was formed from plants buried millions of years ago. | Heat and pressure slowly changed them into coal.
+ Petroleum is called black gold. | It is dark in colour and very valuable.
+ Burning petrol and diesel makes the air dirty. | Vehicles give out smoke and harmful gases.
+ Turning off the engine at a red light saves fuel. | It also makes less smoke.
- Fossil fuels will never finish. | They are limited and take millions of years to form.
- CNG makes more smoke than diesel. | CNG burns more cleanly.
- Petroleum is found on the leaves of trees. | It is taken out from deep under the ground or the sea bed.
+ Jharkhand is known for its coal mines. | Jharia and Bokaro are in Jharkhand.

# Food, Culture and Languages of Regions
? Which language is mainly spoken in {}? | In which state is {} mainly spoken? | Match each state with its main language.
Tamil Nadu|Tamil
Kerala|Malayalam
Karnataka|Kannada
Gujarat|Gujarati
Odisha|Odia
Punjab|Punjabi
Assam|Assamese
Maharashtra|Marathi
? Where is {} mainly celebrated? | Which festival is mainly celebrated in {}? | Match each festival with the place where it is mainly celebrated.
Onam|Kerala
Pongal|Tamil Nadu
Bihu|Assam
Hornbill Festival|Nagaland
Chhath Puja|Bihar
Losar|Ladakh
? What kind of house is a {}? | Which house is {}? | Match each house with its description.
houseboat|a home on water
igloo|made of blocks of ice
stilt house|raised on bamboo posts
tent|made of cloth and easy to move
donga|a simple boat in which families live in Kashmir
? What is the capital of {}? | Of which state is {} the capital? | Match each state with its capital.
Assam|Dispur
Odisha|Bhubaneswar
Kerala|Thiruvananthapuram
Chhattisgarh|Raipur
Jharkhand|Ranchi
Karnataka|Bengaluru
+ People near the sea eat a lot of fish and coconut. | These are easy to get near the coast.
+ Houses in Rajasthan have thick mud walls to keep them cool. | Thick walls keep the heat out.
+ Bamboo houses on posts are found in parts of Assam. | They stay above flood water and damp ground.
- All people in India speak the same mother tongue. | India has many languages. The Constitution lists 22 of them.
- Onam is a harvest festival of Punjab. | Onam is celebrated in Kerala. Baisakhi is a harvest festival of Punjab.
- Wheat is the main food in very wet parts of Assam. | Rice is the main food there, because it grows well in wet fields.
+ Chillies were brought to India by traders from other lands. | They came from South America.

# Young Ones of Animals
? What is the young one of a {} called? | Which animal has a young one called a {}? | Match each animal with its young one.
dog|puppy
cat|kitten
cow|calf
sheep|lamb
goat|kid
horse|foal
hen|chick
duck|duckling
lion|cub
frog|tadpole
kangaroo|joey
deer|fawn
swan|cygnet
pig|piglet
butterfly|caterpillar
? What sound does a {} make? | Which animal is known for this sound: {}? | Match each animal with its sound.
lion|roar
dog|bark
horse|neigh
snake|hiss
donkey|bray
frog|croak
owl|hoot
? Where does a {} live? | Which animal lives in a {}? | Match each animal with its home.
bird|nest
horse|stable
bee|hive
spider|web
lion|den
rabbit|burrow
dog|kennel
+ A tadpole lives in water and looks different from a frog. | It grows legs and loses its tail as it becomes a frog.
+ The young one of an elephant is called a calf. | The young ones of a cow and a whale are also called calves.
+ Mammals feed their young ones with milk. | Dogs, cows and whales are mammals.
- A bat lays eggs. | A bat is a mammal. It gives birth to young ones.
- The young one of a goose is called a gander. | It is called a gosling. A gander is a male goose.
- Birds give birth to live young ones. | Birds lay eggs.
+ A cuckoo lays its eggs in the nest of a crow. | The crow looks after the eggs.

# Body Parts of Plants and Animals
? What is the work of the {}? | Which part of the body does this work: {}? | Match each part of the body with its work.
heart|pumping blood
lungs|breathing
kidneys|cleaning the blood and making urine
brain|thinking and controlling the body
stomach|digesting food
bones|giving shape and support to the body
? What is the work of the {} of a plant? | Which part of a plant does this work: {}? | Match each part of a plant with its work.
root|holding the plant in the soil and taking in water
stem|carrying water and food and holding up the leaves
leaf|making food with sunlight
flower|making seeds and fruits
fruit|protecting the seeds
? With what does {} breathe? | |
a fish|gills
a human being|lungs
an earthworm|skin
an insect|small holes on its body
? Which part of the plant do we eat in {}? | |
carrot|root
sugarcane|stem
spinach|leaves
cauliflower|flower
mango|fruit
gram|seeds
+ Leaves make food with sunlight, water and carbon dioxide. | This is called photosynthesis.
+ The green colour of leaves comes from chlorophyll. | Chlorophyll catches sunlight.
+ An adult human body has 206 bones. | A baby has more, and some join as it grows.
+ A duck has webbed feet for swimming. | The skin between the toes pushes the water.
- The heart helps us to digest food. | The heart pumps blood. The stomach and intestines digest food.
- The potato that we eat is a root. | The potato is an underground stem.
- Fish breathe with lungs. | Most fish breathe with gills.
+ The skin is the largest organ of the human body. | It covers and protects the body.

# International Organisations
? Where is the headquarters of {}? | Which organisation has its headquarters in {}? | Match each organisation with its headquarters.
the United Nations|New York
the World Bank|Washington, D.C.
the World Health Organization (WHO)|Geneva
UNESCO|Paris
SAARC|Kathmandu
the International Court of Justice|The Hague
? What is the main work of {}? | Which organisation does this work: {}? | Match each organisation with its work.
the United Nations|keeping peace among countries
the World Bank|lending money to countries for development
WHO|improving health in the world
UNICEF|helping children
UNESCO|education, science and culture
the World Trade Organization|setting rules for trade
? What does {} stand for? | |
WHO|World Health Organization
UNICEF|United Nations Children's Fund
SAARC|South Asian Association for Regional Cooperation
IMF|International Monetary Fund
+ The United Nations was formed in 1945. | United Nations Day is on 24 October.
+ India was one of the first members of the United Nations. | India joined in 1945.
+ The Security Council has five permanent members. | They are China, France, Russia, the UK and the USA.
+ The United Nations has six official languages. | They are Arabic, Chinese, English, French, Russian and Spanish.
- The headquarters of the United Nations is in New Delhi. | It is in New York.
- India is a permanent member of the UN Security Council. | India has been a member for short terms, but it is not a permanent member.
- UNICEF mainly works for old buildings. | UNICEF works for children. UNESCO lists World Heritage Sites.
+ World Health Day is on 7 April. | WHO was founded on that day in 1948.

# Literary and Cultural Personalities
? Who wrote "{}"? | Which book was written by {}? | Match each book with its writer.
Gitanjali|Rabindranath Tagore
Godan|Munshi Premchand
Wings of Fire|A. P. J. Abdul Kalam
Panchatantra|Vishnu Sharma
Ramcharitmanas|Tulsidas
Malgudi Days|R. K. Narayan
Discovery of India|Jawaharlal Nehru
Arthashastra|Kautilya (Chanakya)
Abhijnana Shakuntalam|Kalidasa
? In which field is {} famous? | |
Kabir|poems and dohas|Kabir was a saint and poet.
Aryabhata|mathematics and astronomy|He worked in the time of the Guptas.
Tansen|music|Tansen sang in the court of Akbar.
M. F. Husain|painting|He was a well-known modern painter.
Rukmini Devi Arundale|Bharatanatyam dance|She founded Kalakshetra in Chennai.
? Who is called the {}? | What is {} called? | Match each title with the person.
Bharat Kokila (Nightingale of India)|Sarojini Naidu
Iron Man of India|Sardar Vallabhbhai Patel
Father of the Nation|Mahatma Gandhi
Gurudev|Rabindranath Tagore
Missile Man of India|A. P. J. Abdul Kalam
+ Rabindranath Tagore was the first Indian to win a Nobel Prize. | He won it for literature in 1913.
+ Subhadra Kumari Chauhan wrote the poem "Jhansi ki Rani". | It is about Rani Lakshmibai.
+ Ruskin Bond writes stories in English about the hills. | He lives in Mussoorie.
+ Tenali Raman was a poet in the court of Krishnadevaraya. | He is known for his wit.
- Munshi Premchand wrote Gitanjali. | Rabindranath Tagore wrote Gitanjali.
- The Ramayana in Sanskrit was written by Tulsidas. | Valmiki wrote it. Tulsidas wrote Ramcharitmanas in Awadhi.
- Tansen was a famous wrestler. | Tansen was a musician.

# Literary and Cultural Awards
? For what work is the {} given? | Which award is given for {}? | Match each award with the work it is given for.
Jnanpith Award|literature
Dadasaheb Phalke Award|lifetime work in cinema
Dronacharya Award|coaching in sports
Shanti Swarup Bhatnagar Prize|science
Sangeet Natak Akademi Award|music, dance and drama
Param Vir Chakra|bravery in war
? Who {}? | |
won the Jnanpith Award for 2025|R. Vairamuthu|The Tamil poet R. Vairamuthu won the 60th Jnanpith Award.
won the Jnanpith Award for 2024|Vinod Kumar Shukla|He was a Hindi writer from Chhattisgarh.
won the first Jnanpith Award, for 1965|G. Sankara Kurup|He was a Malayalam poet.
was the first woman to win the Jnanpith Award|Ashapurna Devi|She wrote in Bengali.
? In which field did {} win a Nobel Prize? | |
Rabindranath Tagore|Literature|He won it in 1913.
C. V. Raman|Physics|He won it in 1930.
Mother Teresa|Peace|She won it in 1979.
Amartya Sen|Economics|He won it in 1998.
+ The Bharat Ratna is India's highest civilian award. | It was started in 1954.
+ Kailash Satyarthi won the Nobel Peace Prize in 2014. | He works for the rights of children.
+ M. S. Swaminathan was given the Bharat Ratna in 2024. | He is called the father of the Green Revolution in India.
+ The Sahitya Akademi Award is given to writers in Indian languages. | The Sahitya Akademi is in New Delhi.
- The Padma Shri is higher than the Bharat Ratna. | The order is Bharat Ratna, Padma Vibhushan, Padma Bhushan and Padma Shri.
- The Dronacharya Award is given to film actors. | It is given to sports coaches.
- The Jnanpith Award is given for sports. | It is given for literature.
+ Sachin Tendulkar was the first sportsperson to get the Bharat Ratna. | He received it in 2014.

# Natural Calamities: Flood and Earthquake
? What is {} called? | |
the shaking of the ground|an earthquake
water covering land that is usually dry|a flood
a long time without rain|a drought
a mass of rocks and mud sliding down a slope|a landslide
huge sea waves after an earthquake under the sea|a tsunami
? What should you do {}? | |
during an earthquake inside a house|go under a strong table and hold it
during an earthquake in the open|stay away from buildings and electric poles
when a flood is coming|move to higher ground
after a flood, before drinking water|boil the water
? In which year did {} happen? | | Match each disaster with its year.
the earthquake at Bhuj in Gujarat|2001
the tsunami that hit south India|2004
the earthquake in Nepal|2015
the floods at Kedarnath|2013
the great floods in Kerala|2018
+ The Richter scale tells us how strong an earthquake is. | A seismograph records the shaking.
+ Planting trees helps to reduce floods. | Roots hold the soil and slow down the water.
+ The Kosi river is called the Sorrow of Bihar. | It has caused many floods.
+ The place on the ground just above the start of an earthquake is the epicentre. | The shaking is usually strongest there.
- We should use the lift during an earthquake. | The lift can stop. Use the stairs after the shaking ends.
- We should stand near a glass window during an earthquake. | Glass can break and hurt us.
- Floods happen only in deserts. | Floods are common near rivers and coasts after heavy rain.
+ NDRF teams rescue people during disasters in India. | NDRF means National Disaster Response Force.

# Evaporation, Condensation and the Water Cycle
? What is the change from {} called? | What change is called {}? | Match each change with its name.
water to water vapour|evaporation
water vapour to water|condensation
ice to water|melting
water to ice|freezing
? What is the reason for this: {}? | |
wet clothes dry in the sun|evaporation
drops of water form outside a cold glass|condensation
ice cream turns to liquid on a hot day|melting
water becomes ice in the freezer|freezing
? What do we call {}? | |
water falling from clouds as drops|rain
tiny drops of water on grass in the early morning|dew
small balls of ice falling from clouds|hail
a cloud very close to the ground|fog
+ Clothes dry faster on a windy day. | Wind carries away the water vapour.
+ Clouds are made of tiny drops of water. | Water vapour cools high in the air and forms drops.
+ Heat from the Sun drives the water cycle. | It turns water into vapour.
+ Water boils at 100 °C at sea level. | It freezes at 0 °C.
- Clothes dry faster on a cold, damp day. | They dry faster on a hot, dry and windy day.
- Water evaporates only when it boils. | It evaporates slowly at any temperature.
- Water vapour is easy to see. | We cannot see it. The white cloud above hot water is made of tiny drops.
+ Water in an earthen pot stays cool. | Water comes out through tiny holes and evaporates, which cools the pot.

# Life of Farmers and Farming
?* In which season is {} mainly grown in north India? | | | It is grown in every season
paddy|Kharif, sown with the monsoon
wheat|Rabi, sown in winter
watermelon|Zaid, grown in summer
? What is {} called? | What does {} mean? | Match each farm work with its name.
turning and loosening the soil|ploughing
putting seeds in the soil|sowing
giving water to crops|irrigation
cutting the ripe crop|harvesting
separating grain from the stalks|threshing
removing unwanted plants|weeding
? What is a {} used for? | Which tool is used for {}? | Match each farm tool with its use.
plough|turning the soil
sickle|cutting the crop
seed drill|sowing seeds in rows
sprinkler|watering the field like rain
tractor|pulling heavy farm machines
? Which place is the biggest producer of {} in India? | |
tea|Assam
coffee|Karnataka
saffron|Jammu and Kashmir
rubber|Kerala
+ Earthworms make the soil soft and rich. | They are called friends of the farmer.
+ Compost is made from rotting leaves and dung. | It is a natural fertiliser.
+ Paddy needs a lot of water. | It grows well where there is heavy rain.
+ Farmers keep some good seeds for the next season. | They dry them and store them safely.
- Wheat is sown in the hottest part of summer. | Wheat is sown in winter, around November.
- Using too much chemical fertiliser is good for the soil. | Too much of it harms the soil.
- Drip irrigation wastes the most water. | It saves water by giving it in drops near the roots.
+ Growing different crops one after another keeps the soil healthy. | This is called crop rotation.

# Tribal Communities and Forest Produce
? In which state do the {} mainly live? | | Match each tribe with the state where it mainly lives.
Bodo|Assam
Toda|Tamil Nadu
Khasi|Meghalaya
Angami|Nagaland
Apatani|Arunachal Pradesh
Baiga|Madhya Pradesh
Munda|Jharkhand
? What do we make from {}? | |
lac|bangles
bamboo|baskets and mats
mahua flowers|food and drink
sal leaves|leaf plates
resin of the pine tree|turpentine
? Which forest product comes from {}? | |
the trunk of a tree with hard wood|timber
honeycombs on tall trees|honey
an insect that lives on some trees|lac
the bark or sap of some trees|gum
+ Jhum farming means clearing and burning a small part of a forest to grow crops. | After some years the land is left to rest.
+ The Chipko movement was started to save trees. | People hugged the trees so that they could not be cut.
+ Birsa Munda was a tribal leader who fought against the British. | He was from the Munda tribe.
+ The Right to Forest Act helps people who have lived in forests for many years. | They have a right over the forest land and its produce.
- Forests cause less rain and more floods. | Forests help to bring rain and reduce floods.
- The Todas mainly live in Punjab. | The Todas live in the Nilgiri Hills of Tamil Nadu.
- Warli painting comes from Kashmir. | It is made by the Warli people of Maharashtra.
+ Many medicines are made from forest plants. | Neem, tulsi and amla are used in medicines.

# India at a Glance
? What is the capital of {}? | Which state has {} as its capital? | Match each state with its capital.
Bihar|Patna
Rajasthan|Jaipur
Madhya Pradesh|Bhopal
Karnataka|Bengaluru
Odisha|Bhubaneswar
Assam|Dispur
Kerala|Thiruvananthapuram
Telangana|Hyderabad
Jharkhand|Ranchi
? Which is {}? | |
the largest state of India by area|Rajasthan|Rajasthan is in the west of India and has the Thar Desert.
the smallest state of India by area|Goa|Goa is on the west coast.
the state with the most people|Uttar Pradesh|It has more people than any other state.
the state with the longest sea coast|Gujarat|Gujarat is on the Arabian Sea.
the state where the Sun rises first in India|Arunachal Pradesh|It is in the far east of India.
? On which side of India is {}? | |
Pakistan|west
Bangladesh|east
Sri Lanka|south
China|north
? In which year did {}? | |
India become free|1947|India became free on 15 August 1947.
India become a republic|1950|The Constitution came into force on 26 January 1950.
the Quit India Movement begin|1942|Gandhiji gave the call "Do or Die".
the Dandi March take place|1930|Gandhiji walked to Dandi to break the salt law.
+ India has 28 states and 8 Union Territories. | The number of Union Territories became 8 in 2020.
+ New Delhi is the capital of India. | The Parliament and Rashtrapati Bhavan are there.
+ The Bay of Bengal is to the east of India. | The Arabian Sea is to the west.
+ The Tropic of Cancer passes through India. | It passes through eight states, such as Gujarat and Madhya Pradesh.
- Lakshadweep is a group of islands in the Bay of Bengal. | Lakshadweep is in the Arabian Sea. The Andaman and Nicobar Islands are in the Bay of Bengal.
- India is in the continent of Africa. | India is in Asia.
- Republic Day is on 15 August. | Republic Day is on 26 January. Independence Day is on 15 August.

# Personalities and Achievements
? Who {}? | What did {} do? | Match each achievement with the person.
made the first useful electric bulb|Thomas Edison
invented the telephone|Alexander Graham Bell
explained gravity after watching things fall|Isaac Newton
discovered penicillin|Alexander Fleming
discovered radium with her husband|Marie Curie
won the Nobel Prize in Physics for work on the scattering of light|C. V. Raman
? Who was the first {}? | |
Indian to live on the International Space Station|Shubhanshu Shukla|He went there in 2025.
woman President of India|Pratibha Patil|She became President in 2007.
woman Prime Minister of India|Indira Gandhi|She became Prime Minister in 1966.
President of India|Dr Rajendra Prasad|He was President from 1950 to 1962.
Indian woman to climb Mount Everest|Bachendri Pal|She climbed it in 1984.
+ D. Gukesh became the youngest world chess champion. | He won the title in 2024, when he was 18.
+ Droupadi Murmu is the first President of India from a tribal community. | She became President in 2022.
+ Mother Teresa won the Nobel Peace Prize. | She won it in 1979 for her work among the poor.
+ Nelson Mandela worked against unfair treatment of black people in South Africa. | He became the President of South Africa in 1994.
- The Wright brothers made the first railway engine. | They made and flew the first aeroplane, in 1903.
- Dr B. R. Ambedkar was a cricket player. | He led the group that wrote the Constitution of India.

# National Organisations
? What is the main work of {}? | Which Indian organisation does this work: {}? | Match each Indian organisation with its work.
ISRO|sending satellites and spacecraft into space
DRDO|making weapons and equipment for the defence forces
the Reserve Bank of India|issuing bank notes and guiding banks
the Election Commission of India|holding elections
NCERT|preparing school books
?* Where is the headquarters of {}? | | | Chennai, Kolkata
ISRO|Bengaluru
the Reserve Bank of India|Mumbai
the Election Commission of India|New Delhi
+ ISRO landed Chandrayaan-3 on the Moon in 2023. | It landed near the south pole of the Moon.
- The Reserve Bank of India runs all the trains. | Indian Railways runs the trains. The Reserve Bank guides the banks.

# Solar System
? Which planet is {}? | What is {} known as among the planets? | Match each description with the planet.
the largest planet|Jupiter
the planet nearest to the Sun|Mercury
the red planet|Mars
the hottest planet|Venus
the planet with the brightest rings|Saturn
the planet farthest from the Sun|Neptune
? What is {}? | |
the Sun|a star
the Moon|a natural satellite
Chandrayaan-3|a spacecraft
the Milky Way|a galaxy
+ There are eight planets in the solar system. | Pluto is now called a dwarf planet.
+ The Earth is the third planet from the Sun. | Mercury and Venus are nearer to the Sun.
- The Sun is a planet. | The Sun is a star. It gives its own light.
- The Earth is the largest planet. | Jupiter is the largest planet.

# Renewable Energy
? Which device {}? | |
makes electricity from sunlight|a solar panel
makes electricity from moving air|a wind turbine
makes cooking gas from cow dung|a biogas plant
makes electricity from falling water at a dam|a water turbine
+ Solar energy does not make smoke. | It is clean and does not get used up.
+ Electricity made from falling water is called hydroelectricity. | It is made at dams such as Bhakra Nangal.
- Wind energy is a non-renewable source. | Wind does not get used up, so it is renewable.

# Climate
? What do we call {}? | |
the winds that bring most of the rain to India|the monsoon
the slow warming of the Earth|global warming
the state of the air on one day at one place|weather
the usual weather of a place over many years|climate
+ Most of India gets its rain from June to September. | This is the time of the south-west monsoon.
+ Mawsynram in Meghalaya is one of the wettest places on the Earth. | It gets very heavy rain in the monsoon.
- Deserts get heavy rain all through the year. | Deserts get very little rain.
`);
const SYLLABUS = { 'National Symbols of India': ['Icons and Symbols of India'], 'India at a Glance': 0, 'Art and Culture of India': ['Major Religions of India', 'Art and Culture: Music and Dance', 'Historical Monuments', 'Food, Culture and Languages of Regions'], 'Literary and Cultural Awards': 0,
  'National and International Personalities': ['Literary and Cultural Personalities', 'Personalities and Achievements'], 'Indian Defence System': ['Defence Forces'], 'Sports': ['Sports and Games'], 'National and International Organisations': ['International Organisations', 'National Organisations'],
  'Solar System and Our Earth': ['Solar System', 'Shape of the Earth and Gravitation'], 'Mountain Terrain and Lifestyle': 0, 'Water Cycle, Evaporation and Condensation': ['Evaporation, Condensation and the Water Cycle'], 'Energy: Renewable and Non-Renewable': ['Renewable Energy', 'Non-Renewable Energy: Fossil Fuels'],
  'Climate and Natural Calamities': ['Climate', 'Natural Calamities: Flood and Earthquake'], 'Use of Water in Daily Life': ['Traditional Water Harvesting', 'Experiments with Water'], 'Taste, Digestion and Food Preservation': ['Taste and Digestion', 'Cooking and Preserving Food'], 'Farmers, Farming, Seed Germination and Dispersal': ['Life of Farmers and Farming', 'Germination and Seed Dispersal'],
  'Tribal Communities and Forests': ['Tribal Communities and Forest Produce'], 'Scientific Devices Used in Daily Life': 0, 'Water Pollution and Microbial Diseases': 0, 'Humans and Animals': ['Animals and Human Beings'], 'Functions of Plants, Animals and the Human Body': ['Body Parts of Plants and Animals'], 'Super Senses and Young Ones of Animals': ['Super Senses of Plants and Animals', 'Young Ones of Animals'] };
return Object.entries(SYLLABUS).map(([name, from]) => { const b = (from || [name]).map(n => blocks.find(x => x.name === n)); return { name, tabs: b.flatMap(x => x.tabs), says: b.flatMap(x => x.says), events: [] }; });
});
