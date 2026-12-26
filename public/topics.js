/* Sainik School Class 9: facts for General Science and Social Science, one block for each syllabus topic.
   #  topic name
   ?  question about the item | question about the answer | instruction for a matching question   (leave a part empty if it does not work)
   ?* the same, for a table where answers repeat; extra wrong options follow the last bar
      item | answer | optional explanation
   +  a true statement | why        -  a false statement | why        @  event | year
   To add variety, add lines. In a matching table every item and answer must be different. */
(function (root, f) { if (typeof module === 'object' && module.exports) module.exports = f; else root.Topics = f; })(typeof self !== 'undefined' ? self : this, (() => {
const read = text => { const out = []; let t, tab; for (const raw of text.trim().split('\n')) { const l = raw.trim(); if (!l) continue; const c = l[0], r = l.slice(c === '?' && l[1] === '*' ? 2 : 1).split('|').map(x => x.trim());
  if (c === '#') { t = { name: r[0], tabs: [], says: [], events: [] }; out.push(t); }
  else if (c === '?') { tab = { ask: r[0], back: r[1] || '', match: r[2] || '', many: l[1] === '*', alt: r[3] ? r[3].split(',').map(x => x.trim()) : null, rows: [] }; t.tabs.push(tab); }
  else if (c === '+' || c === '-') t.says.push([c === '+', r[0], r[1]]);
  else if (c === '@') t.events.push([r[0], +r[1]]);
  else tab.rows.push(l.split('|').map(x => x.trim())); } return out; };
return { read, science: read(`
# Fossil Fuel: Coal and Petroleum
? What is {} mainly used for? | Which product is used for {}? | Match each product with its use.
coke|making steel
coal tar|making dyes, perfumes and explosives
bitumen|surfacing roads
paraffin wax|making candles
LPG|cooking at home
lubricating oil|reducing friction in machines
petrol|running scooters and cars
+ Coal was formed from plants that were buried millions of years ago. | This slow change of dead plants into coal is called carbonisation.
+ Petroleum was formed from organisms that lived in the sea. | Their bodies were buried under sand and clay, and changed without air.
- Coke is made by burning coal in plenty of air. | Coke is made by heating coal in the absence of air.
- Fossil fuels can be made again in a few years. | They take millions of years to form.
+ The parts of petroleum are separated by refining. | This is done in a petroleum refinery.
- CNG is natural gas stored as a solid. | CNG is natural gas stored under high pressure as a gas.
+ Coal gas is obtained when coal is processed to get coke. | It is used as a fuel in industries near coal plants.
# Combustion and Flame
? What is {}? | Which term means {}? | Match each term with its meaning.
ignition temperature|the lowest temperature at which a substance catches fire
spontaneous combustion|catching fire suddenly without any apparent cause
rapid combustion|burning quickly to give heat and light
an explosion|a sudden reaction that gives heat, light, sound and a lot of gas
an inflammable substance|a substance with a very low ignition temperature
incomplete combustion|burning with too little oxygen, which gives carbon monoxide
+ The outer zone of a candle flame is the hottest. | The wax vapour burns completely there.
+ The middle zone of a candle flame is yellow. | Burning is incomplete there, and hot carbon particles glow.
- Water is the best extinguisher for fires in electrical equipment. | Water may conduct electricity and harm people. Carbon dioxide is safer.
+ Carbon dioxide covers a fire like a blanket. | It is heavier than oxygen and cuts off the supply of air.
- Charcoal burns with a large flame. | Charcoal does not turn into vapour, so it glows without a flame.
- A paper cup full of water catches fire at once when heated. | The water takes away the heat, so the paper does not reach its ignition temperature.
+ Substances that turn into vapour while burning give flames. | Wax and kerosene are examples.
# Cell Structure and Function
? What is the main job of the {} in a cell? | Which part of the cell does this: {}? | Match each part of the cell with its job.
nucleus|controls the activities of the cell
mitochondria|release energy from food
cell membrane|controls what enters and leaves the cell
chloroplast|makes food using sunlight
cell wall|gives shape and strength to plant cells
vacuole|stores water and other substances
ribosomes|make proteins
+ Mitochondria have a double membrane. | They are the site of respiration in the cell.
- Ribosomes are covered by a membrane. | Ribosomes have no membrane around them.
+ Bacteria do not have a well-organised nucleus. | Such cells are called prokaryotic cells.
- Animal cells have a cell wall. | A cell wall is found in plant cells, not in animal cells.
+ Plant cells usually have one large vacuole. | Animal cells have much smaller vacuoles.
- All cells have the same shape. | Nerve cells are long and branched, and red blood cells are round.
+ Nerve cells receive and pass on messages. | Their long, branched shape helps them do this.
# Reproduction in Plants and Animals
? What is {}? | Which term means {}? | Match each term with its meaning.
fertilisation|the joining of a sperm and an egg
a zygote|the single cell formed after fertilisation
an embryo|the group of cells that develops from the zygote
metamorphosis|the change of a larva into an adult through drastic changes
binary fission|one parent dividing into two
budding|a new organism growing out of a bulge on the parent
pollination|the transfer of pollen from the anther to the stigma
+ Hydra reproduces by budding. | A bud grows on its body and separates as a new Hydra.
- Amoeba reproduces by laying eggs. | Amoeba divides into two by binary fission.
+ Fertilisation takes place outside the body in frogs. | The female lays eggs in water, and the male releases sperms over them.
- Viviparous animals lay eggs. | Viviparous animals give birth to young ones. Oviparous animals lay eggs.
+ Potato plants can grow from the eyes of a potato. | This is vegetative propagation.
+ Dolly the sheep was produced by cloning. | She was the first mammal cloned from an adult cell.
- The ovary of a flower produces pollen. | Pollen is produced in the anther.
# Force, Friction and Pressure
? What type of force is this: {}? | | Match each action with the type of force.
a magnet pulling an iron nail|magnetic force
an apple falling from a tree|gravitational force
a bullock pulling a cart|muscular force
a rolling ball slowing down on grass|frictional force
a rubbed comb picking up bits of paper|electrostatic force
+ A body can be at rest when the net force on it is zero. | Balanced forces do not change the state of motion.
- A body with zero net force must be moving. | It may be at rest or moving at a constant velocity.
+ A force can change the shape of a body. | Pressing dough or stretching a rubber band are examples.
+ Pressure in a liquid increases with depth. | This is why dams are thicker at the base.
- Liquids press only on the bottom of a vessel. | They also press on the walls.
+ Broad straps on a school bag reduce the pressure on the shoulders. | The same force is spread over a larger area.
- Magnetic force acts only when two objects touch. | It is a non-contact force.
# Sound and its basics
? What is {}? | Which term means {}? | Match each term with its meaning.
amplitude|the greatest distance of a vibrating body from its rest position
frequency|the number of vibrations in one second
the time period|the time taken for one vibration
pitch|the shrillness or flatness of a sound
the larynx|the voice box that produces sound in humans
the eardrum|a stretched membrane in the ear that vibrates with sound
+ Sound cannot travel through a vacuum. | Sound needs a medium, and a vacuum has none.
- Sound travels faster in air than in steel. | Sound travels faster in solids than in gases.
+ A louder sound has a larger amplitude. | Loudness depends on amplitude.
- The pitch of a sound depends on its amplitude. | Pitch depends on frequency.
+ Humans can hear sounds from about 20 Hz to 20,000 Hz. | Sounds outside this range are inaudible to us.
- A man's voice usually has a higher pitch than a child's. | Children's vocal cords are shorter, so their voices have a higher pitch.
+ Dogs can hear some sounds that humans cannot. | They can hear frequencies above 20,000 Hz.
# Reflection and Dispersion of Light
? What is {}? | Which term means {}? | Match each term with its meaning.
the normal|the line at 90° to the mirror where the ray strikes it
regular reflection|reflection from a smooth surface in one direction
diffused reflection|reflection from a rough surface in many directions
dispersion|the splitting of white light into its colours
the retina|the screen at the back of the eye where the image forms
the iris|the part of the eye that controls the size of the pupil
+ A rainbow is caused by the dispersion of sunlight. | Water drops in the air split white light into colours.
- The angle of incidence is measured from the surface of the mirror. | It is measured from the normal.
+ The image in a plane mirror is laterally inverted. | Left appears as right, and right as left.
- A plane mirror forms a real image. | A plane mirror forms a virtual image.
- The laws of reflection do not hold for rough surfaces. | Each ray still obeys the laws. The rays go in different directions because the surface is uneven.
+ No image is seen when light falls on the blind spot of the eye. | There are no sensory cells at that spot.
+ The Braille system uses raised dots that are read by touch. | It helps people who cannot see to read.
# Metals and Non Metals
? Which substance fits this: {}?
the metal that is liquid at room temperature|Mercury
a lustrous non-metal|Iodine
a metal stored in kerosene|Sodium
a non-metal stored under water|Phosphorus
the metal used for wrapping food|Aluminium
the metal used most in household electric wires|Copper
the non-metal used to purify drinking water|Chlorine
the main metal that rusts in moist air|Iron
+ Oxides of metals are usually basic. | Magnesium oxide turns red litmus blue.
+ Oxides of non-metals are usually acidic. | Sulphur dioxide in water forms sulphurous acid.
- Copper can displace zinc from zinc sulphate solution. | Copper is less reactive than zinc.
+ Zinc gives hydrogen with dilute hydrochloric acid. | A salt and hydrogen gas are formed.
- All non-metals are soft and dull. | Diamond is very hard, and iodine is shiny.
+ Metals can be beaten into thin sheets. | This property is called malleability.
- Sodium is a hard metal. | Sodium is so soft that it can be cut with a knife.
# Synthetic Fibers and Plastics
? Which property or use fits {}? | Which material fits this: {}? | Match each material with its property or use.
rayon|artificial silk made from wood pulp
nylon|a strong fibre used for ropes and parachutes
Teflon|a non-stick coating on cookware
Bakelite|electrical switches and handles
melamine|fire-resistant plastic for kitchenware
acrylic|a fibre that looks like wool
polyester|a fabric that does not wrinkle easily
+ Bakelite is a thermosetting plastic. | It cannot be softened by heating once it is set.
+ Polythene and PVC are thermoplastics. | They can be softened by heat and moulded again.
- Plastics are biodegradable. | They take very many years to break down.
- Rayon is made from petroleum. | Rayon is made from wood pulp.
+ Nylon was prepared without using any plant or animal raw material. | It was the first fully synthetic fibre.
+ Synthetic clothes are risky near a fire. | They melt and stick to the skin.
- Synthetic fibres soak up more water than cotton. | They soak up very little water, so they dry quickly.
# Chemical Effects of Electric Current
? What is {}? | Which term means {}? | Match each term with its meaning.
an electrode|a rod through which current enters or leaves a liquid
the anode|the electrode joined to the positive terminal
the cathode|the electrode joined to the negative terminal
an electrolyte|a liquid that conducts electricity and changes chemically
an LED|a lamp that glows even when the current is weak
electroplating|coating an object with a layer of metal using current
+ Distilled water is a poor conductor of electricity. | It has no dissolved salts.
+ Adding common salt makes distilled water conduct electricity. | The salt solution is a good conductor.
- Sugar solution conducts electricity as well as lemon juice does. | Sugar does not form charged particles in water, so its solution conducts very poorly.
+ Bubbles of gas may form at the electrodes when current passes through a solution. | This is a chemical effect of current.
- Vegetable oil is a good conductor of electricity. | Oils do not conduct electricity.
+ Tap water conducts electricity better than distilled water. | Tap water has small amounts of mineral salts.
- Touching switches with wet hands is safe. | Water with salts conducts electricity, so there is a risk of shock.
# Stars and Solar Systems
? Which planet is {}?
the largest|Jupiter
nearest to the Sun|Mercury
called the red planet|Mars
the brightest in the night sky|Venus
famous for its bright rings|Saturn
farthest from the Sun|Neptune
known for being highly tilted, so it seems to roll on its side|Uranus
? What is {}? | Which term means {}? | Match each term with its meaning.
an asteroid|a rocky body found mostly between Mars and Jupiter
a comet|a body that shows a bright tail near the Sun
a meteor|a streak of light made by an object burning up in the air
a meteorite|an object from space that reaches the ground
a constellation|a group of stars that forms a recognisable pattern
a natural satellite|a body in space that moves round a planet
+ The Moon has no light of its own. | It reflects the light of the Sun.
- Shooting stars are stars that fall from the sky. | They are meteors burning up in the Earth's atmosphere.
+ The Pole Star seems to stay in the same place. | It lies almost in line with the axis of the Earth.
- A light year is a unit of time. | It is the distance light travels in one year.
+ The tail of a comet always points away from the Sun. | Sunlight and particles from the Sun push it away.
+ Venus rotates from east to west. | Most other planets rotate from west to east.
- The Earth is the only planet with a moon. | Mars, Jupiter and Saturn also have moons.
# Pollution of Air and Water
? Which harm is linked with {}? | What is linked with {}? | Match each pollutant with its harm.
CFCs|damage to the ozone layer
sulphur dioxide|acid rain
carbon monoxide|less oxygen being carried by the blood
extra fertiliser washed into ponds|too much growth of algae
untreated sewage in rivers|the spread of cholera and typhoid
+ Acid rain damages the marble of the Taj Mahal. | This effect is called marble cancer.
- Clear water is always safe to drink. | It may still have germs and dissolved impurities.
+ Water that is fit for drinking is called potable water. | It can be made safe by filtering and boiling.
+ CNG causes less air pollution than diesel. | It burns more cleanly.
- Carbon monoxide has a strong smell, so it is easy to notice. | It has no smell, which makes it dangerous.
+ Hot water released into a river can harm fish. | It raises the temperature and lowers the oxygen in the water.
- Smog is a mixture of dust and rain. | Smog is formed when smoke mixes with fog.
# Global Warming
? What is {}? | Which term means {}? | Match each term with its meaning.
the greenhouse effect|the trapping of the Sun's heat by gases in the air
global warming|the slow rise in the average temperature of the Earth
afforestation|planting trees over a large area
deforestation|clearing forests to use the land for other purposes
carbon dioxide|the main greenhouse gas from burning fuels
the Kyoto Protocol|an agreement between countries to cut greenhouse gases
+ Methane is a greenhouse gas. | Methane, carbon dioxide, nitrous oxide and water vapour trap heat.
- Oxygen is the main greenhouse gas. | Oxygen does not trap heat. Carbon dioxide is the main one released by people.
+ Melting glaciers can raise the sea level. | This may flood low-lying coasts.
- The Earth would be better off with no greenhouse effect at all. | Without it the Earth would be too cold for life.
+ Cutting down forests adds to global warming. | Trees take in carbon dioxide.
+ Using buses and trains in place of cars helps to slow global warming. | Less fuel is burnt for each person.
- Burning more coal reduces the carbon dioxide in the air. | Burning coal releases carbon dioxide.
# Micro-Organisms
? What is {} known for? | Which microorganism is linked with {}? | Match each microorganism with what it is linked to.
Lactobacillus|turning milk into curd
yeast|making bread dough rise
Rhizobium|fixing nitrogen in the roots of pulses
Penicillium|giving an antibiotic
Plasmodium|causing malaria
?* Which type of microorganism causes {}?
malaria|Protozoan|Malaria is caused by Plasmodium, a protozoan carried by the female Anopheles mosquito.
tuberculosis|Bacterium|Tuberculosis is caused by a bacterium and spreads through the air.
cholera|Bacterium|Cholera is caused by a bacterium and spreads through dirty water and food.
typhoid|Bacterium|Typhoid is caused by a bacterium and spreads through water.
chickenpox|Virus|Chickenpox is caused by a virus and spreads through air and contact.
polio|Virus|Polio is caused by a virus.
ringworm|Fungus|Ringworm is caused by a fungus, not by a worm.
- Antibiotics can cure the common cold. | The cold is caused by viruses, and antibiotics do not work on viruses.
+ Viruses reproduce only inside the cells of a host. | Outside a host they do not multiply.
- Yeast is a bacterium. | Yeast is a fungus with a single cell.
+ Pasteurised milk is heated to about 70 °C and cooled quickly. | This stops the growth of microbes.
+ Salt and sugar can preserve food. | They draw out the water that microbes need.
+ The female Aedes mosquito carries the dengue virus. | It breeds in clean, still water.
- All bacteria are harmful. | Many are useful, such as those that make curd.
# Some Natural Phenomenon
? What is {}? | Which term means {}? | Match each term with its meaning.
lightning|an electric discharge between clouds, or between a cloud and the ground
earthing|the transfer of charge from an object to the Earth
an electroscope|a device that tests whether an object has charge
a lightning conductor|a metal rod that protects a building from lightning
a seismograph|an instrument that records the waves of an earthquake
a fault zone|a weak zone near the edge of the Earth's plates
+ Like charges repel each other. | Unlike charges attract each other.
- It is safe to stand under a tall tree during lightning. | Lightning often strikes tall objects.
+ The power of an earthquake is stated on the Richter scale. | Really destructive earthquakes are above 7 on this scale.
- Scientists can tell the exact time of the next earthquake. | It is not yet possible to predict when and where one will occur.
+ A car with its windows shut is a safe place during a thunderstorm. | The charge passes over the metal body to the ground.
+ Earthquakes are caused by the movement of the Earth's plates. | The plates brush past or push against each other.
- The charge on a rubbed plastic comb moves along the comb like a current. | It stays in one place, so it is called static electricity.
# How to find calorific value of fuel?
? What is the {}? | Which quantity is {}? |
calorific value of a fuel|the heat produced by burning 1 kg of it completely
ignition temperature of a fuel|the lowest temperature at which it catches fire
mass of a fuel burnt|the amount of fuel used up in kilograms
total heat produced|the calorific value multiplied by the mass burnt
+ The calorific value of a fuel is given in kJ/kg. | It tells the heat from 1 kg of the fuel.
+ LPG has a higher calorific value than wood. | So less LPG is needed to give the same heat.
- A fuel with a low calorific value is the best fuel. | A good fuel gives a lot of heat for each kilogram.
+ Hydrogen has a very high calorific value. | It gives about 150,000 kJ for each kilogram.
- Calorific value depends on the size of the stove. | It is a property of the fuel.
- Dry cow dung cake gives more heat per kilogram than petrol. | Cow dung cake gives far less heat per kilogram.
# Electroplating and Artificial Jewellery
? Why is {} used for coating? | Which metal is used for {}? | Match each coating metal with its use.
chromium|giving taps and car parts a shine that does not corrode
tin|lining iron cans that store food
zinc|protecting iron bridges and cars from rust
gold|making cheap ornaments look like gold jewellery
silver|giving cheap tableware a silver look
+ The object to be plated is made the cathode. | Metal from the solution is deposited on it.
+ Copper sulphate solution is used for copper plating. | The solution must contain a salt of the coating metal.
- Electroplating is based on the heating effect of current. | It is based on the chemical effect of current.
+ In copper plating, the anode is a plate of pure copper. | It dissolves and keeps up the copper in the solution.
- Food cans are lined with zinc because zinc is less reactive than iron. | They are lined with tin. Tin is less reactive than iron, while zinc is more reactive.
+ Chromium is costly, so only a thin layer of it is used. | The object itself is made of a cheaper metal.
- Used electroplating solution can be thrown into a river safely. | It is a harmful waste with strict rules for its disposal.
# Relation between types of friction
? What is {}? | Which term means {}? | Match each term with its meaning.
static friction|the friction that must be overcome to start moving an object at rest
sliding friction|the friction when one surface slides over another
rolling friction|the friction when a body rolls over a surface
fluid friction|the drag that air or water puts on a moving object
a lubricant|a substance such as oil that reduces friction
a streamlined shape|a body shape that reduces drag
+ Sliding friction is a little less than static friction. | It is easier to keep a box moving than to start it.
+ Rolling friction is less than sliding friction. | This is why luggage has wheels.
- A polished floor has no friction at all. | Polishing lowers friction but never makes it zero.
- Friction is always harmful. | We could not walk, write or hold things without it.
+ Friction depends on how hard the two surfaces press together. | A heavier box is harder to push.
+ Ball bearings change sliding into rolling. | This reduces friction in machines.
- Treads on tyres are made to reduce friction. | They increase the grip on the road.
# Cropping Seasons
?* In which season is {} mainly grown in India? | | | All seasons
paddy|Kharif|Kharif crops are sown with the monsoon. Paddy needs a lot of water.
maize|Kharif|Maize is a kharif crop, sown with the monsoon.
soyabean|Kharif|Soyabean is a kharif crop, sown with the monsoon.
groundnut|Kharif|Groundnut is a kharif crop, sown with the monsoon.
wheat|Rabi|Rabi crops are grown in winter, from about October to March.
gram|Rabi|Gram is a rabi crop, grown in winter.
mustard|Rabi|Mustard is a rabi crop, grown in winter.
linseed|Rabi|Linseed is a rabi crop, grown in winter.
watermelon|Zaid|Zaid crops are grown in the short summer season between rabi and kharif.
muskmelon|Zaid|Muskmelon is a zaid crop, grown in the short summer season.
cucumber|Zaid|Cucumber is a zaid crop, grown in the short summer season.
+ Kharif crops are sown in the rainy season. | In India this is usually from June to September.
+ Rabi crops grow in the winter season. | This is usually from October to March.
- Wheat is a kharif crop. | Wheat is a rabi crop.
+ Paddy is not usually grown in winter because it needs a lot of water. | The monsoon supplies this water.
- Mustard is sown in June with the monsoon. | Mustard is a rabi crop, sown at the start of winter.
+ Zaid crops are grown between the rabi and kharif seasons. | Watermelon and cucumber are examples.
# Agricultural Practices
? What is {}? | Which word means {}? | Match each farming step with its meaning.
ploughing|loosening and turning the soil
sowing|putting seeds in the soil
irrigation|supplying water to crops at intervals
weeding|removing unwanted plants
harvesting|cutting the ripe crop
threshing|separating grain from the cut crop
winnowing|separating grain from chaff with wind
? What is a {} used for? | Which tool or store is used for {}? | Match each item with its use.
seed drill|sowing seeds at the right depth and distance
sickle|cutting the ripe crop by hand
combine|harvesting and threshing together
hoe|removing weeds and loosening the soil by hand
silo|storing grain on a large scale
sprinkler|watering uneven land
+ Manure adds humus to the soil. | It improves the texture of the soil and its hold on water.
- Chemical fertilisers add a lot of humus to the soil. | Fertilisers give nutrients but no humus.
+ Damaged seeds float on water. | They are hollow, so they are lighter than healthy seeds.
+ Growing pulses adds nitrogen to the soil. | Rhizobium in their roots fixes nitrogen.
- Drip irrigation wastes a lot of water. | Water falls drop by drop at the roots, so very little is wasted.
+ Grain is dried in the sun before it is stored. | Moisture helps insects and microbes to grow.
- Weeds help the main crop to grow faster. | Weeds compete with the crop for water, nutrients and light.
# Conservation of Plants and Animals
? What is {}? | Which term means {}? | Match each term with its meaning.
biodiversity|the variety of living things in an area
an endemic species|a species found only in one particular area
an endangered species|a species whose number is so low that it may die out
an extinct species|a species that no longer exists
an ecosystem|living things of an area together with their surroundings
migration|the movement of animals to another place in a certain season
the Red Data Book|a record of endangered animals and plants
+ Deforestation can lead to floods and droughts. | Forests hold soil and water, and help to bring rain.
- Endemic species are found all over the world. | They are found only in one particular area.
+ Recycling paper helps to save trees. | Less wood is needed to make new paper.
+ Some birds fly long distances to escape a very cold winter. | They are called migratory birds.
- Deforestation makes the soil more fertile. | Without trees the top soil is washed away, and the land loses fertility.
- An extinct species can be seen in a few forests. | An extinct species no longer exists anywhere.
+ Reforestation means planting trees again where forests were destroyed. | It restores the forest with the same kinds of trees.
# Biosphere Reserves, National Parks and Sanctuaries
? In which state is {} National Park? | Which national park is in {}? | Match each national park with its state.
Kaziranga|Assam
Jim Corbett|Uttarakhand
Gir|Gujarat
Kanha|Madhya Pradesh
Ranthambore|Rajasthan
Sundarbans|West Bengal
Periyar|Kerala
Bandipur|Karnataka
? What is {}? | Which place is {}? | Match each place with its meaning.
a biosphere reserve|a large area that protects wildlife and the traditional life of local people
a national park|a protected area where wild animals live freely in their natural habitat
a zoo|a place where animals are kept in artificial settings
a wildlife sanctuary|a place where animals are protected from hunting, though some human activity is allowed
+ The Pachmarhi Biosphere Reserve is in Madhya Pradesh. | It includes Satpura National Park.
+ Project Tiger was started to protect tigers. | It began in 1973.
- Hunting is allowed inside a wildlife sanctuary. | Killing or capturing animals there is banned.
- Animals in a zoo live in their natural habitat. | A zoo keeps them in artificial settings.
+ The one-horned rhinoceros is protected in Kaziranga. | Kaziranga is in Assam.
+ A biosphere reserve may contain national parks and sanctuaries. | Pachmarhi contains one national park and two sanctuaries.
# Reaching the age of Adolescence
? What is {}? | Which term means {}? | Match each term with its meaning.
adolescence|the period of life when the body changes towards maturity
the Adam's apple|the voice box that can be seen as a bulge in the throat
a balanced diet|food with all the nutrients in the right amounts
acne|pimples caused by more active oil and sweat glands
a growth spurt|a sudden increase in height
+ Adolescence usually lasts from about 11 to 18 or 19 years of age. | Adolescents are also called teenagers.
- All children reach their full height by the age of 10. | Height usually increases until about 18.
+ Adolescents need food rich in iron. | Iron helps to build blood. Leafy vegetables and jaggery are good sources.
+ A person's height depends partly on genes from the parents. | Good food in the growing years also matters.
- A person should take a drug just because friends suggest it. | Drugs are addictive and harm the body. Take only what a doctor prescribes.
+ A daily bath is important during adolescence. | Sweat glands are more active at this age.
- Girls and boys grow at exactly the same rate. | Girls often grow faster at first, but both reach full height by about 18.
# Changes during Puberty
? What is {}? | Which term means {}? | Match each term with its meaning.
puberty|the stage when the body becomes able to reproduce
menarche|the first menstrual flow
menopause|the stage when menstruation stops
menstruation|the monthly shedding of the lining of the uterus
secondary sexual characters|features that help to tell a boy from a girl
+ The voice of boys usually becomes deeper at puberty. | The voice box grows larger.
+ Human cells have 23 pairs of chromosomes. | One pair is the sex chromosomes.
- The sex of a child is decided by the mother alone. | It depends on whether the sperm of the father carries an X or a Y chromosome.
+ A child with two X chromosomes is a girl. | A child with one X and one Y chromosome is a boy.
- Changes at puberty are caused by a change in diet. | They are controlled by hormones.
+ Shoulders usually become broader in boys at puberty. | Muscles also grow more in boys.
- Puberty begins at the same age in every child. | The age differs from person to person.
# Endocrine Glands and Hormones
? Which hormone does the {} make? | Which gland makes {}? | Match each gland with its hormone.
thyroid gland|thyroxine
pancreas|insulin
adrenal gland|adrenaline
testes|testosterone
ovaries|estrogen
pituitary gland|growth hormone
? What does {} do in the body? | Which hormone does this: {}? | Match each hormone with its main function.
insulin|lowers the sugar level in the blood
glucagon|raises the sugar level in the blood
adrenaline|prepares the body for fight or flight
thyroxine|regulates metabolism
growth hormone|controls the normal growth of the body
+ Endocrine glands release hormones directly into the blood. | They have no ducts.
- Endocrine glands send hormones through ducts. | They are ductless glands.
+ Lack of insulin can cause diabetes. | The sugar level in the blood stays too high.
+ Iodine is needed to make thyroxine. | A lack of iodine can cause goitre.
- The pituitary gland is in the neck. | It is attached to the base of the brain. The thyroid is in the neck.
+ Tadpoles need thyroxine to change into frogs. | Without iodine in the water, they cannot become adults.
- Adrenaline is made by the pancreas. | It is made by the adrenal glands.
`), social: read(`
# Geographical Diversity of India
? What is {}? | Which name fits this: {}? | Match each place with its description.
Himadri|the highest range of the Himalayas
Himachal|the middle range of the Himalayas, with many hill stations
the Shivalik|the outermost and lowest range of the Himalayas
the Aravalli|one of the oldest mountain ranges, mostly in Rajasthan
the Deccan Plateau|the high land between the Western and Eastern Ghats
the Sundarbans|the mangrove forest in the Ganga delta
Lakshadweep|a group of coral islands in the Arabian Sea
+ The Western Ghats are higher than the Eastern Ghats. | They form an almost unbroken line along the west coast.
- The Narmada flows into the Bay of Bengal. | It flows west into the Arabian Sea.
+ The Northern Plains were built up by soil brought by rivers. | The Ganga, Indus and Brahmaputra systems deposited it.
- Lakshadweep lies in the Bay of Bengal. | It lies in the Arabian Sea. The Andaman and Nicobar Islands lie in the Bay of Bengal.
- The Himalayas are older than the Aravalli Hills. | The Aravallis are far older. The Himalayas are young mountains.
+ Peninsular India has water on three sides. | They are the Arabian Sea, the Indian Ocean and the Bay of Bengal.
+ The Thar Desert is in the west of India. | Most of it is in Rajasthan.
# Resource and their Conservation
? Which term fits this: {}? | | Match each description with the term.
resources that are renewed quickly|renewable resources
resources with a limited stock|non-renewable resources
using resources carefully and giving them time to renew|resource conservation
meeting present needs without harming the future|sustainable development
the number and abilities of people|human resources
? Which conditions suit {} best? | Which crop grows best in {}? | Match each crop with the conditions that suit it.
cotton|black soil and many frost-free days
rice|heavy rain and clayey soil that holds water
tea|well-drained hill slopes with a cool climate
jute|alluvial soil with a hot and humid climate
millets|dry areas with less fertile soil
+ Black soil is good for growing cotton. | It holds moisture for a long time.
+ Terrace farming helps to stop soil erosion on slopes. | The steps slow down the running water.
- Overgrazing protects the soil. | It removes the plant cover, so the soil is washed or blown away.
- Coal is a renewable resource. | It takes millions of years to form.
+ Rainwater harvesting raises the level of ground water. | Rainwater is collected and allowed to soak into the ground.
+ Contour ploughing slows the flow of water down a slope. | The furrows run across the slope.
- Shelter belts are rows of buildings that protect fields. | They are rows of trees planted to slow the wind.
# Weather and Climate
? What does a {} measure or show? | Which instrument measures or shows {}? | Match each instrument with what it measures.
barometer|air pressure
anemometer|wind speed
hygrometer|humidity
rain gauge|rainfall
thermometer|temperature
wind vane|wind direction
+ Climate is the average weather of a place over many years. | About 30 years or more are studied. Weather can change in hours.
- Weather and climate mean the same thing. | Weather is the day-to-day state of the air. Climate is its long-term pattern.
+ Places near the sea have a moderate climate. | The sea heats and cools slowly.
+ High places are usually cooler than low places at the same latitude. | Temperature falls as height increases.
- The summer monsoon winds blow from the land to the sea. | They blow from the sea to the land and bring rain.
+ Most of India gets its rain from the south-west monsoon. | It usually reaches Kerala around the start of June.
- The kind of clothes people wear decides the climate of a place. | Latitude, height, distance from the sea and winds affect climate.
# Land form and Life
? What is {}? | Which landform is {}? | Match each landform with its description.
a plateau|raised land with a mostly flat top
a plain|a wide stretch of flat, low land
a valley|low land between hills or mountains
a delta|land formed where a river drops its soil near the sea
a glacier|a slow-moving mass of ice
a mountain|land that rises steeply to a narrow peak
+ Many minerals are found on plateaus. | The Chota Nagpur Plateau has coal and iron ore.
+ River plains are often thickly populated. | They have fertile soil and are easy to build on.
- The Himalayas were worn down by age into low, rounded hills. | They are young fold mountains with high, sharp peaks.
+ The Tibetan Plateau is called the Roof of the World. | It is the highest and largest plateau.
- Farming is easiest on steep mountain slopes. | The slopes are steep and the soil is thin, so farmers cut terraces.
+ Tourism is a source of income in many mountain areas. | People visit for the scenery and for trekking.
- Deserts are always hot. | Some deserts, such as Ladakh, are cold.
# Locating places on the Earth
? What is the position of the {}? | Which line is at {}? | Match each line with its position.
Equator|0° latitude
Tropic of Cancer|23½° north latitude
Tropic of Capricorn|23½° south latitude
Arctic Circle|66½° north latitude
Antarctic Circle|66½° south latitude
Prime Meridian|0° longitude
+ Lines of latitude are parallel to the Equator. | They are also called parallels.
+ All lines of longitude meet at the poles. | They are half circles from the North Pole to the South Pole.
- All parallels of latitude are equal in length. | They become shorter towards the poles.
+ The Earth turns through 15° in one hour. | It turns 360° in 24 hours.
- Indian Standard Time is behind Greenwich time. | It is 5 hours 30 minutes ahead.
+ The Tropic of Cancer passes through Madhya Pradesh. | It passes through eight Indian states.
- The Prime Meridian passes through New Delhi. | It passes through Greenwich in England.
# Ocean and Continents
? Which ocean {}? |
is the largest and deepest|Pacific Ocean
is shaped like the letter S|Atlantic Ocean
is named after a country|Indian Ocean
is the smallest and lies around the North Pole|Arctic Ocean
surrounds Antarctica|Southern Ocean
? Which continent {}? |
is the largest|Asia
is the smallest|Australia
has the Nile and the Sahara|Africa
has the Amazon and the Andes|South America
is covered by ice for the whole year|Antarctica
is separated from Asia by the Ural Mountains|Europe
+ About 71% of the Earth's surface is covered by water. | Most of it is in the oceans.
- Most of the water on the Earth is fresh water. | More than 97% is salty.
+ The Mariana Trench is in the Pacific Ocean. | It is the deepest known part of the oceans.
+ The Equator passes through Africa. | It also passes through South America and the islands of Asia.
- Australia is larger than Africa. | Australia is the smallest continent.
- The Himalayas are in Europe. | They are in Asia.
+ Oceans help to control the climate of the Earth. | They store heat and give water vapour for rain.
# From the Rulers to the Ruled: Type of Government
? What is {}? | Which system means {}? | Match each system with its meaning.
democracy|rule by the people through leaders they elect
monarchy|rule by a king or queen
dictatorship|rule by one person who holds all power
oligarchy|rule by a small, powerful group
theocracy|rule by religious leaders in the name of God
? What is the main job of the {}? | Which body {}? |
legislature|makes the laws
executive|puts the laws into effect
judiciary|settles disputes and explains the laws
Election Commission|holds free and fair elections
+ The three organs of government are the legislature, the executive and the judiciary. | Each one checks the others.
- The judiciary makes the laws in India. | The legislature makes laws. The judiciary explains them and settles disputes.
+ In a republic the head of state is not a hereditary ruler. | The President of India is elected.
+ India has a parliamentary form of democracy. | The Prime Minister and the ministers answer to the Lok Sabha.
- In a dictatorship people can change the ruler through free elections. | One person holds all power without free elections.
+ The government in India works at the national, state and local levels. | This shares power over a large country.
- In a direct democracy only elected leaders vote on laws. | In a direct democracy the people themselves decide.
# The Constitution of India
? What does Article {} of the Constitution deal with? | Which Article deals with {}? | Match each Article with its subject.
14|equality before the law
17|the end of untouchability
19|freedom of speech and other freedoms
21|protection of life and personal liberty
21A|free and compulsory education for children
24|the ban on child labour in factories
32|the right to go to the Supreme Court
? What was the role of {} in making the Constitution? | Who {}? |
B. R. Ambedkar|led the Drafting Committee
Rajendra Prasad|was the President of the Constituent Assembly
Jawaharlal Nehru|moved the Objectives Resolution
B. N. Rau|was the constitutional adviser
+ The Constitution came into force on 26 January 1950. | This day is celebrated as Republic Day.
+ The Constitution was adopted on 26 November 1949. | This day is now Constitution Day.
- The Constitution of India provides for a single House of Parliament. | There are two Houses: the Lok Sabha and the Rajya Sabha.
+ India is a secular state. | The state has no official religion.
- The Right to Property is a Fundamental Right today. | The 44th Amendment of 1978 removed it from the list.
+ Fundamental Duties are listed in Article 51A. | They were added in 1976.
- Fundamental Rights cannot be protected by any court. | A person can go to a High Court or the Supreme Court.
# Universal Franchise and India's Electoral System
? What is {}? | Which term means {}? | Match each term with its meaning.
universal adult franchise|the right of every adult citizen to vote
a constituency|an area whose voters elect one representative
an EVM|the machine used to record votes
the electoral roll|the official list of voters
NOTA|the choice to reject all the candidates
the Model Code of Conduct|rules that parties and candidates follow before an election
+ The voting age in India is 18 years. | It was lowered from 21 by the 61st Amendment.
- The Election Commission works under the ruling party. | It is an independent body set up by the Constitution.
+ The first general election in India was held in 1951 and 1952. | It was held on the basis of universal adult franchise.
- Only people who can read and write may vote. | Every adult citizen can vote, with or without schooling.
- The people of India elect the President directly. | Elected members of Parliament and of the state assemblies elect the President.
+ Voting in India is by secret ballot. | No one can find out whom a person voted for.
+ General elections to the Lok Sabha are normally held every five years. | They can be held earlier if the House is dissolved.
# The Parliament System: Legislature and Executive
? Which office fits this: {}?
the head of state in India|President
the head of the Union government|Prime Minister
the head of a state government|Chief Minister
the person who conducts the business of the Lok Sabha|Speaker
the ex-officio Chairman of the Rajya Sabha|Vice-President
the constitutional head of a state|Governor
? What is {}?
the minimum age to contest a Lok Sabha election|25 years
the minimum age to become President|35 years
the minimum age to enter the Rajya Sabha|30 years
the minimum age to vote|18 years
the normal term of the Lok Sabha|5 years
the term of a Rajya Sabha member|6 years
+ The President is a part of Parliament. | Parliament means the President and the two Houses.
- The Rajya Sabha is dissolved every 5 years. | It is a permanent House. One third of its members retire every 2 years.
+ Voters elect Lok Sabha members directly. | Members win their seats in general elections.
+ A money bill can be introduced only in the Lok Sabha. | The Rajya Sabha can only suggest changes to it.
- The Council of Ministers answers to the Rajya Sabha alone. | It is collectively responsible to the Lok Sabha.
+ A bill needs the assent of the President to become an Act. | This comes after both Houses pass it.
- A Minister of State holds a higher rank than a Cabinet Minister. | Cabinet Ministers hold the highest rank among ministers.
# Grassroot Democracy: Local and Self Government
? What is {}? | Which body or person is {}? | Match each term with its meaning.
the Gram Sabha|the meeting of all the adult voters of a village
the Gram Panchayat|the elected council of a village
the Sarpanch|the head of a Gram Panchayat
the Panchayat Samiti|the local body at the block level
the Zila Parishad|the local body at the district level
a Municipal Corporation|the local body of a big city
a Nagar Panchayat|the local body of an area changing from village to town
+ The Panchayati Raj system has three levels. | They are the village, the block and the district.
+ At least one third of the seats in Panchayats are reserved for women. | Many states now reserve half.
- The Prime Minister appoints the Sarpanch of every village. | The people of the village elect the Panchayat.
+ The 73rd Amendment gave Panchayats a place in the Constitution. | The 74th Amendment did the same for towns.
- The Gram Sabha is the law-making body of the state. | It is the meeting of all adult voters of a village.
+ A Patwari keeps the land records of a village. | The post has other names in some states.
+ The term of a Panchayat is five years. | Fresh elections are then held.
# From Barter to Money
? What is {}? | Which term means {}? | Match each term with its meaning.
barter|exchanging goods for goods without money
double coincidence of wants|each person having what the other one wants
currency|the money in common use in a country
UPI|a system for sending money at once with a phone
a coin|a piece of metal with a fixed value
the Reserve Bank of India|the bank that issues currency notes in India
+ Barter needs both people to want what the other has. | This makes trade slow and difficult.
+ Cowrie shells were once used as money in India. | They were small, lasting and easy to count.
- Money has to be made of gold to have value. | Paper notes and digital money work because people trust them.
+ Early Indian coins were often punch-marked. | Symbols were punched on pieces of silver or copper.
- Any bank in India can print currency notes. | The Reserve Bank of India issues them.
+ Money can be saved for later use. | It is a store of value. Many bartered goods spoil.
- Digital payment means that no bank record is kept. | Each payment is recorded by the bank.
# Understanding Market
? What is {}? | Which term means {}? | Match each term with its meaning.
a wholesaler|a trader who buys in bulk and sells to shopkeepers
a retailer|a shopkeeper who sells to the final buyer
a consumer|a person who buys goods for use
demand|the amount of a good that people want to buy at a price
supply|the amount of a good that sellers offer at a price
a weekly market|a market held on a fixed day of the week
? What does the {} mark show? | Which mark is used for {}? | Match each mark with what it is used for.
FSSAI|the safety of packed food
AGMARK|the quality of farm products
ISI|the standard of industrial goods
Hallmark|the purity of gold jewellery
BEE star|the energy saved by electrical goods
+ A market connects buyers and sellers. | It need not be a single place. Online markets do the same.
- Markets exist only in villages. | They exist in villages, towns, cities and online.
+ The price of a good usually rises when demand rises and supply stays the same. | More buyers compete for the same goods.
- A good harvest usually makes the price of vegetables rise. | Supply goes up, so the price usually falls.
+ A wholesaler links the producer and the retailer. | The wholesaler buys in bulk and sells to shops.
- A seller may charge more than the MRP on a packet. | MRP is the maximum retail price, so charging more is against the law.
# Economic Activity around us
?* Which sector does {} belong to? | | | Quaternary sector, None of these
fishing|Primary sector|Primary activities take things directly from nature.
mining|Primary sector|Mining takes minerals from the Earth, so it is a primary activity.
forestry|Primary sector|Forestry uses natural resources directly, so it is a primary activity.
making cars|Secondary sector|Secondary activities turn raw materials into goods.
making sugar from sugarcane|Secondary sector|The raw material is processed into a new product.
building houses|Secondary sector|Construction is counted as a secondary activity.
banking|Tertiary sector|Tertiary activities are services that support people and other sectors.
transport by truck|Tertiary sector|Transport is a service.
teaching in a school|Tertiary sector|Teaching is a service.
? What is {} known for? | Which city is known for {}? | Match each city with its industry.
Jamshedpur|iron and steel
Bengaluru|information technology
Surat|diamond cutting
Kanpur|leather goods
Moradabad|brassware
Kanchipuram|silk sarees
+ Farming is a primary activity. | It depends directly on nature.
- A doctor works in the secondary sector. | A doctor gives a service, so this is the tertiary sector.
+ The three sectors depend on one another. | A sugar mill needs cane from farms and trucks for transport.
- Cooking for one's own family is an economic activity. | No money or payment is involved, so it is non-economic.
+ Milk cooperatives such as Amul link all three sectors. | They collect, process and sell milk.
- Making cloth from cotton is a primary activity. | It turns raw material into a product, so it is secondary.
# The Beginning of Indian Civilization
? What is {} known for? | Which site is known for {}? | Match each Harappan site with what it is known for.
Mohenjo-daro|the Great Bath
Lothal|a dockyard
Dholavira|large water reservoirs
Kalibangan|marks of a ploughed field
Rakhigarhi|being the largest Harappan site in India
+ Harappan cities had a planned drainage system. | Covered drains ran along the streets.
+ The Harappans made bronze. | They mixed copper with tin.
- The Harappan script has been fully read. | Scholars have not yet been able to read it.
+ The Harappans grew cotton. | They were among the first people in the world to grow it.
- The Harappans used iron tools widely. | Iron came into wide use much later.
+ Harappan seals often show animals and signs. | Many are made of steatite, a soft stone.
- The Great Bath was found at Lothal. | It was found at Mohenjo-daro.
# India's Cultural Root
? What is the {} known for? | Which text is known for {}? | Match each text with what it is known for.
Rig Veda|being the oldest of the four Vedas
Sama Veda|its chants and melodies
Yajur Veda|its directions for rituals
Upanishads|ideas about the self and Brahman
Jatakas|stories of the earlier births of the Buddha
Panchatantra|teaching wisdom through animal stories
+ There are four Vedas. | They are Rig, Yajur, Sama and Atharva.
+ The Buddha gave his first sermon at Sarnath. | Sarnath is near Varanasi.
- The Buddha gained enlightenment at Lumbini. | He was born at Lumbini and gained enlightenment at Bodh Gaya.
+ Mahavira is the 24th Tirthankara of Jainism. | He taught non-violence, truth and simple living.
- Jainism supports violence in daily life. | Ahimsa, or non-violence, is its central teaching.
+ The Vedas were passed on by word of mouth for a very long time. | They were learnt by heart before they were written down.
- The Upanishads are stories about kings and wars. | They are about ideas such as the self, Brahman and rebirth.
# New Beginnings City and States
? What was the capital of {}? | Which mahajanapada had its capital at {}? | Match each mahajanapada with its capital.
Magadha|Rajagriha
Kosala|Shravasti
Vatsa|Kaushambi
Avanti|Ujjayini
Gandhara|Takshashila
Vajji|Vaishali
Anga|Champa
+ Ancient texts name sixteen mahajanapadas. | They were large states of about the 6th century BCE.
+ Vajji was a gana, where many leaders took decisions together. | Most other mahajanapadas had kings.
- All the mahajanapadas were ruled by one emperor. | They were separate states that often fought each other.
+ Iron tools helped to clear forests and grow more food. | This helped towns to grow.
- Janapada means a city made of gold. | It means the land where a people set foot and settled.
+ Many capitals of the mahajanapadas had strong walls or moats. | They protected the city.
- Magadha was in the far south of India. | It was in the south of present-day Bihar.
# The Rise of Empire
? What is {} known for? | Who is known for {}? | Match each person with what he is known for.
Chandragupta Maurya|founding the Maurya Empire
Kautilya|the Arthashastra
Megasthenes|the book Indica
Ashoka|the war of Kalinga and his edicts
Mahapadma Nanda|founding the Nanda dynasty
Alexander|the battle against Porus
+ Pataliputra was the capital of the Maurya Empire. | It is now Patna.
+ Ashoka gave up conquest after the war of Kalinga. | He was moved by the suffering and turned to dhamma.
- Ashoka's edicts were written only in English. | Most are in Prakrit in the Brahmi script.
+ The national emblem of India comes from the Lion Capital at Sarnath. | It was made in the time of Ashoka.
- Kautilya was an ambassador from Greece. | He was the adviser of Chandragupta Maurya. Megasthenes was the Greek ambassador.
+ Magadha had iron ore and fertile land nearby. | These helped it to become powerful.
- The Maurya Empire was founded by Ashoka. | It was founded by Chandragupta, his grandfather.
@ Beginning of the Maurya Empire | -321
@ Alexander reaches north-west India | -327
@ War of Kalinga | -261
@ End of the Maurya Empire | -185
# The Age of Reorganization
? Which dynasty did {} belong to? | Which ruler belonged to the {}? | Match each ruler with the dynasty.
Pushyamitra|Shunga dynasty
Gautamiputra Satakarni|Satavahana dynasty
Kanishka|Kushana dynasty
Kharavela|Chedi dynasty of Kalinga
Karikala|Chola dynasty
Menander|Indo-Greeks
+ The Kushanas issued gold coins. | They also controlled a part of the Silk Route.
+ The Gandhara school of art shows Greek influence. | It made many images of the Buddha.
- The Satavahanas ruled only in Punjab. | They ruled large parts of the Deccan.
+ Sangam literature is in Tamil. | It tells about the Cheras, Cholas and Pandyas.
- The Shunga dynasty was started by Ashoka. | Pushyamitra started it after killing the last Maurya ruler.
+ The Pandya kingdom was known for its pearls. | Madurai was its capital.
- Kanishka was a Gupta ruler. | He was the best-known Kushana ruler.
# The Gupta Era: An age of Tireless creativity
? What is {} known for? | Who is known for {}? | Match each person with what he is known for.
Kalidasa|the play Abhijnanashakuntalam
Aryabhata|stating that the Earth turns on its axis
Varahamihira|the Brihat Samhita
Samudragupta|the Prayag Prashasti
Chandragupta II|the title Vikramaditya
Faxian|his travels from China to India
+ The iron pillar at Mehrauli in Delhi has hardly rusted. | It shows the skill of Gupta metal workers.
+ Many of the Ajanta cave paintings belong to this period. | They show scenes from the life of the Buddha.
- Aryabhata was a great military general. | He was a mathematician and astronomer.
+ Aryabhata explained eclipses by shadows. | He said they are caused by the shadows of the Moon and the Earth.
- Faxian was a traveller from Greece. | He came from China.
+ The Prayag Prashasti was written by Harishena. | It praises the victories of Samudragupta.
- The Guptas ruled before the Mauryas. | The Gupta Empire began around 320 CE, long after the Mauryas.
# Reshaping India's Political Map
? What is {} known for? | Who is known for {}? | Match each ruler with what he is known for.
Qutb-ud-din Aibak|starting the Delhi Sultanate
Alauddin Khalji|controlling prices in the markets
Muhammad bin Tughlaq|moving the capital to Daulatabad
Babur|winning the first battle of Panipat
Akbar|the policy of peace with all
Shah Jahan|building the Taj Mahal
Krishnadevaraya|the rule of Vijayanagara at its height
Sher Shah Suri|the silver rupiya
+ Razia Sultan was the only woman to rule the Delhi Sultanate. | She ruled from 1236 to 1240.
- The first battle of Panipat was won by Ibrahim Lodi. | Babur defeated him in 1526.
+ Hampi was the capital of the Vijayanagara Empire. | It stood on the bank of the Tungabhadra.
+ Maharana Pratap fought the Mughals at Haldighati. | The battle took place in 1576.
- Akbar was the founder of the Mughal Empire. | Babur founded it. Akbar was his grandson.
- Jalaluddin Khalji belonged to the Lodi dynasty. | He founded the Khalji dynasty.
+ The Sikh Gurus faced pressure from some Mughal rulers. | Guru Gobind Singh founded the Khalsa in 1699.
@ Beginning of the Delhi Sultanate | 1206
@ Beginning of the Vijayanagara Empire | 1336
@ Attack of Timur on Delhi | 1398
@ First battle of Panipat | 1526
@ Second battle of Panipat | 1556
@ Battle of Talikota | 1565
@ Battle of Haldighati | 1576
@ Founding of the Khalsa | 1699
# The Rise of Marathas
? What is {} linked with? | Which name or term is linked with {}? | Match each name or term with what it is linked to.
Shivaji|the coronation at Raigad in 1674
the Ashtapradhan|a council of eight ministers
chauth|a claim of one fourth of the revenue
sardeshmukhi|an extra claim of one tenth of the revenue
Baji Rao I|spreading Maratha power into north India
Balaji Vishwanath|making the post of Peshwa powerful
Ahilyabai Holkar|good rule in Malwa and the repair of temples
+ Shivaji used guerrilla warfare. | Small, fast groups made surprise attacks from hill forts.
+ Shivaji built up a navy. | It protected the Konkan coast.
- The Marathas won the third battle of Panipat. | Ahmad Shah Abdali defeated them in 1761.
+ Afzal Khan was a general of Bijapur. | Shivaji killed him near Pratapgad in 1659.
- The Peshwa was a tax on farmers. | The Peshwa was the chief minister of the Maratha state.
+ The English defeated the Marathas in the third Anglo-Maratha war. | The office of the Peshwa ended in 1818.
- Shivaji was crowned at Delhi. | He was crowned at Raigad.
@ Shivaji's escape from Agra | 1666
@ Coronation of Shivaji | 1674
@ Death of Shivaji | 1680
@ Balaji Vishwanath becomes Peshwa | 1713
@ Third battle of Panipat | 1761
@ End of the office of the Peshwa | 1818
# The Colonial Era in India
? What is {} known for? | Who is linked with {}? | Match each British official with the work.
Robert Clive|the victory at Plassey
Lord Cornwallis|the Permanent Settlement
Lord Wellesley|the Subsidiary Alliance
Lord William Bentinck|the ban on sati
Lord Dalhousie|the Doctrine of Lapse
Lord Curzon|the Partition of Bengal
? Which place did {} lead in the revolt of 1857? | Who led the revolt of 1857 at {}? | Match each leader of 1857 with the place.
Rani Lakshmibai|Jhansi
Nana Saheb|Kanpur
Kunwar Singh|Arrah
Begum Hazrat Mahal|Lucknow
Bahadur Shah Zafar|Delhi
? What is {} linked with? | Who is linked with {}? | Match each leader with the event or idea.
Mahatma Gandhi|the Dandi March
Subhas Chandra Bose|the Azad Hind Fauj
Bal Gangadhar Tilak|the newspaper Kesari
Dadabhai Naoroji|the drain of wealth from India
Raja Rammohun Roy|the Brahmo Samaj
Jyotirao Phule|the Satyashodhak Samaj
Vallabhbhai Patel|the joining of the princely states
+ Vasco da Gama reached Calicut in 1498. | This opened a direct sea route from Europe to India.
- The Permanent Settlement fixed the wages of weavers. | It fixed the revenue that zamindars paid to the Company.
+ After the revolt of 1857 the British Crown took over the rule of India. | The East India Company lost its power in 1858.
- The Revolt of 1857 began at Madras. | The sepoys at Meerut rose on 10 May 1857.
+ Sidhu and Kanhu led the Santhal rebellion. | It began in 1855.
+ The Non-Cooperation Movement was called off after the Chauri Chaura incident. | This was in 1922.
- The Battle of Buxar was won by Mir Qasim and his allies. | The East India Company won it in 1764.
@ Vasco da Gama reaches Calicut | 1498
@ Battle of Plassey | 1757
@ Battle of Buxar | 1764
@ Permanent Settlement in Bengal | 1793
@ Ban on sati | 1829
@ Santhal rebellion begins | 1855
@ Revolt that began at Meerut | 1857
@ First session of the Indian National Congress | 1885
@ Partition of Bengal | 1905
@ Champaran Satyagraha | 1917
@ Jallianwala Bagh massacre | 1919
@ Dandi March | 1930
@ Quit India Movement | 1942
`) };
})());
