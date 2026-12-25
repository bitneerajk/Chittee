/* Fact lists used by the question engine. To add variety, add rows: the engine builds the questions, options and solutions.
   Table rows: [item, answer, optional explanation]. Every item and answer in a table with "match" must be unique. */
(function (root, f) { if (typeof module === 'object' && module.exports) module.exports = f; else root.Facts = f; })(typeof self !== 'undefined' ? self : this, (() => {
const W = s => s.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
/* word | answer | meaning */
const syn = W(`abandon|desert|to leave completely
adversity|misfortune|a time of difficulty
benevolent|generous|kind and ready to help
eminent|distinguished|respected in one's work
frugal|thrifty|careful not to waste money
gigantic|colossal|of very great size
hostile|unfriendly|acting like an enemy
meticulous|painstaking|giving attention to every detail
novice|beginner|a person new to some work
perpetual|everlasting|going on for ever
vigilant|watchful|keeping alert for danger
abundant|plentiful|more than enough
accurate|exact|free from mistakes
annual|yearly|happening once a year
assist|help|to give support
brave|courageous|ready to face danger
brief|short|lasting only a little time
candid|frank|honest and open
cease|stop|to come to an end
conceal|hide|to keep out of sight
courteous|polite|showing good manners
diligent|hardworking|careful and steady in work
famous|renowned|known by many people
feeble|weak|without strength
genuine|real|not false
hazard|danger|something that may cause harm
humble|modest|not proud
imitate|copy|to do the same as another
jubilant|joyful|very happy
lament|mourn|to feel or show sorrow
mend|repair|to make whole again
obstinate|stubborn|not willing to change
prohibit|forbid|to say something is not allowed
rapid|quick|happening in a short time
reluctant|unwilling|not wanting to do something
tranquil|peaceful|calm and quiet
vacant|empty|not filled or used
wealthy|rich|having a lot of money
weary|tired|needing rest
treason|disloyalty|betraying one's country`);
const ant = W(`ancient|modern|belonging to a time long ago
artificial|natural|made by people
conceal|reveal|to keep out of sight
deterioration|improvement|the state of becoming worse
hostility|friendship|the behaviour of an enemy
obedient|disobedient|willing to follow orders
pride|humility|a high opinion of oneself
prosperity|poverty|the state of being rich and successful
reluctant|eager|not wanting to do something
arrival|departure|the act of reaching a place
ascend|descend|to go up
barren|fertile|not able to produce crops
bold|timid|brave and confident
cruel|kind|causing pain to others
defeat|victory|a loss in a contest
expand|contract|to become larger
export|import|to send goods out of a country
failure|success|not reaching an aim
flexible|rigid|easy to bend
guilty|innocent|having done wrong
increase|decrease|to become more
liquid|solid|a form that flows
maximum|minimum|the greatest amount
optimist|pessimist|a person who expects good things
permanent|temporary|lasting for ever
praise|blame|to say good things about someone
private|public|meant for one person or group
rough|smooth|having an uneven surface
scarce|abundant|hard to find
shallow|deep|not going far down
superior|inferior|better or higher
transparent|opaque|letting light pass through
unity|division|being together as one
vague|clear|not exact
victory|defeat|winning a contest
visible|hidden|able to be seen
voluntary|compulsory|done by one's own choice
wise|foolish|having good judgement`);
const three = r => [r[0], r[1], null, r[2]];
const opts = r => [r[0], r[1], r[2].split(',').map(x => x.trim()), r[3]];
const spell = W(`Accommodation|Accomodation, Acommodation, Accommodasion|It has double c and double m.
Necessary|Neccessary, Necesary, Neccesary|It has one c and double s.
Separate|Seperate, Separete, Saperate|Remember: there is "a rat" in separate.
Definitely|Definately, Definitly, Defanitely|It is built from "finite".
Government|Goverment, Governmant, Gouvernment|Keep the n of "govern".
Environment|Enviroment, Environmant, Envirnoment|There is an n before the m.
Beautiful|Beautifull, Beutiful, Beautyful|The y of beauty changes to i, and "ful" has one l.
Embarrass|Embarass, Embarras, Emberrass|It has double r and double s.
Occasion|Occassion, Ocassion, Ocasion|It has double c and one s.
Receive|Recieve, Receve, Riceive|Use e before i after the letter c.
Believe|Beleive, Belive, Beleve|Use i before e, as there is no c just before.
Privilege|Priviledge, Previlege, Privelege|There is no d in the word.
Committee|Commitee, Comittee, Committe|It has double m, double t and double e.
Grammar|Grammer, Gramar, Gremmar|It ends in "ar".
Calendar|Calender, Calander, Calandar|It ends in "ar".
Library|Libary, Librery, Liberary|There is an r after the b.
February|Febuary, Februery, Febrary|There is an r after the b.
Disappoint|Dissappoint, Disapoint, Disappoynt|It has one s and double p.
Knowledge|Knowlege, Knoledge, Knowladge|It starts with "know" and has "edge" near the end.
Neighbour|Nieghbour, Neighbur, Neibhour|It has "eigh", as in eight.
Scissors|Scisors, Sissors, Scissers|It starts with sc and has double s inside.
Lieutenant|Leiutenant, Lieutenent, Liutenant|Remember: lie-u-ten-ant.
Parliament|Parliment, Parlaiment, Parliamant|There is an "ia" in the middle.
Tomorrow|Tommorow, Tomorow, Tommorrow|It has one m and double r.
Persuade|Pursuade, Perswade, Persuede|It starts with "per".
Discipline|Disipline, Discipiline, Dicipline|There is an sc after "di".`);
return {
synonyms: syn.map(three), antonyms: ant.map(three),
idioms: W(`a piece of cake|Something very easy
burn the midnight oil|To work late into the night
end in smoke|To come to nothing
once in a blue moon|Very rarely
break the ice|To start a conversation
under the weather|Slightly ill
spill the beans|To give away a secret
hit the nail on the head|To say exactly the right thing
a bolt from the blue|A sudden surprise
turn over a new leaf|To begin to behave better
cry over spilt milk|To regret what cannot be changed
in hot water|In trouble
at the eleventh hour|At the last moment
cost an arm and a leg|To be very expensive
give a cold shoulder|To ignore someone
keep an eye on|To watch carefully
a blessing in disguise|A good thing that seems bad at first
a wild goose chase|A useless search
bury the hatchet|To make peace
call a spade a spade|To speak plainly
in the nick of time|Just before it is too late
pull someone's leg|To joke with someone
see eye to eye|To agree fully`),
collective: W(`soldiers|troop|shoal, bunch, fleet|
ships|fleet|flock, bunch, swarm|
bees|swarm|herd, fleet, bundle|
fish|shoal|herd, flock, litter|
lions|pride|flock, shoal, bunch|
wolves|pack|pride, swarm, fleet|
cattle|herd|swarm, shoal, bunch|
sheep|flock|pride, shoal, fleet|
puppies|litter|fleet, bunch, shoal|
grapes|bunch|pack, herd, litter|
sticks|bundle|herd, litter, pride|
stars|galaxy|herd, bundle, litter|
players|team|swarm, shoal, bundle|
sailors|crew|herd, litter, bunch|
thieves|gang|fleet, shoal, bunch|
stairs|flight|herd, crew, swarm|
mountains|range|crew, herd, swarm|
musicians|band|shoal, herd, litter|`).map(opts),
spelling: spell.map(r => ['', r[0], r[1].split(',').map(x => x.trim()), r[2]]),
prepositions: W(`She has lived in Rewa ____ 2019.|since|for, from, by|"Since" is used with a starting point in time.
He has been waiting ____ two hours.|for|since, from, at|"For" is used with a length of time.
Learning is superior ____ wealth.|to|than, from, by|"Superior" takes "to", not "than".
She is good ____ mathematics.|at|in, on, with|We use "good at" for a skill or a subject.
The victims suffered ____ cholera.|from|of, by, with|"Suffer" takes "from" before a disease.
The cat jumped ____ the wall and ran away.|over|among, into, between|"Over" shows movement from one side to the other.
He is afraid ____ snakes.|of|from, with, by|"Afraid" is followed by "of".
Divide the sweets ____ the two children.|between|among, into, from|"Between" is used for two. "Among" is used for more than two.
The teacher divided the work ____ the five groups.|among|between, into, from|"Among" is used for more than two.
Our school starts ____ 8 o'clock.|at|on, in, by|"At" is used with clock time.
We will meet ____ Monday.|on|at, in, since|"On" is used with days and dates.
He was born ____ 2013.|in|on, at, since|"In" is used with months and years.
The boy is fond ____ music.|of|in, with, to|"Fond" is followed by "of".
I prefer tea ____ coffee.|to|than, from, over than|"Prefer" takes "to", not "than".
She congratulated me ____ my success.|on|for, at, of|"Congratulate" takes "on".
He was accused ____ theft.|of|for, with, by|"Accuse" takes "of".
Please listen ____ me carefully.|to|at, for, on|"Listen" is followed by "to".
The letter was written ____ my sister.|by|from, with, of|"By" shows the doer in a passive sentence.
He cut the apple ____ a knife.|with|by, from, of|"With" shows the tool that is used.
She is married ____ a doctor.|to|with, by, from|"Married" is followed by "to".`).map(opts),
articles: W(`He hopes to become ____ honest officer.|an|a, the, no article|The h in "honest" is silent, so the word starts with a vowel sound: an.
She wants to study at ____ university.|a|an, the, no article|"University" starts with a "yoo" sound, which is a consonant sound: a.
____ Ganga is a holy river.|The|A, An, No article|Names of rivers take "the".
The train was late by ____ hour.|an|a, the, no article|The h in "hour" is silent, so the word starts with a vowel sound: an.
____ sun rises in the east.|The|A, An, No article|There is only one sun, so we use "the".
My father is ____ MLA.|an|a, the, no article|"MLA" starts with the sound "em", which is a vowel sound: an.
I saw ____ one-eyed man.|a|an, the, no article|"One" starts with a "w" sound, which is a consonant sound: a.
He is ____ tallest boy in the class.|the|a, an, no article|The superlative "tallest" takes "the".
____ gold is a precious metal.|No article|A, An, The|Names of metals used in a general sense take no article.
She plays ____ violin very well.|the|a, an, no article|Names of musical instruments usually take "the" after "play".
They play ____ cricket every evening.|no article|a, an, the|Names of games take no article.
He bought ____ umbrella yesterday.|an|a, the, no article|"Umbrella" starts with a vowel sound: an.`).map(opts),
conjunctions: W(`____ it was raining, the match continued.|Although|Because, Unless, So|The two parts show a contrast, so use "although".
He was absent ____ he was ill.|because|although, unless, but|The second part gives the reason.
Work hard ____ you will fail.|or|and, so, because|"Or" shows what will happen if you do not.
____ you hurry, you will miss the bus.|Unless|If, Although, Because|"Unless" means "if not".
She is poor ____ honest.|but|or, so, because|The two qualities contrast, so use "but".
Wait here ____ I come back.|until|unless, since, although|"Until" means up to that time.
____ repeated reminders, he did not reply.|Despite|Although, Because, Unless|"Despite" is followed by a noun and shows contrast.
He is ____ intelligent nor hardworking.|neither|either, not, both|"Neither" goes with "nor".
Not only did she sing, ____ she also danced.|but|and, or, so|"Not only" goes with "but also".
She was tired, ____ she went to bed early.|so|but, or, although|The second part is the result.
Take an umbrella ____ it rains.|in case|so that, unless, although|"In case" means because it may happen.
He ran fast ____ he could catch the train.|so that|because, unless, although|"So that" shows the purpose.`).map(opts),
homophones: W(`The ____ of the school gave a speech.|principal|principle, princeple, prinsipal|"Principal" is the head of a school. "Principle" is a rule or belief.
We went to the market to ____ vegetables.|buy|by, bye, bying|"Buy" means to get by paying.
The ____ was very cold this morning.|weather|whether, wether, wheather|"Weather" is the state of the air. "Whether" means if.
Please write your name on this sheet of ____.|paper|papper, pepper, paiper|"Paper" is the sheet. "Pepper" is a spice.
The hunter saw a ____ in the forest.|deer|dear, deir, dare|"Deer" is an animal. "Dear" means loved.
The wind ____ the leaves away.|blew|blue, blow, bloo|"Blew" is the past of blow. "Blue" is a colour.
There is a ____ in my shoe.|hole|whole, hol, howl|"Hole" is an opening. "Whole" means complete.
The soldiers marched in ____.|pairs|pears, pares, peirs|"Pairs" means twos. "Pears" are fruits.
He could not ____ the noise.|bear|bare, beer, bair|"Bear" means to put up with. "Bare" means uncovered.
The ____ of the mountain was covered with snow.|peak|peek, pique, peack|"Peak" is the top. "Peek" means a quick look.
The king sat on his ____.|throne|thrown, thorn, throan|"Throne" is a royal chair. "Thrown" is a form of throw.
She has a pain in her ____.|heel|heal, hill, he'll|"Heel" is the back of the foot. "Heal" means to get well.`).map(opts),
agreement: W(`The list of names ____ on the table.|is|are, were, have been|The subject is "list", which is singular.
Each of the boys ____ a bicycle.|has|have, are having, were having|"Each" is singular.
Neither of the answers ____ correct.|is|are, were, have been|"Neither" is singular.
Bread and butter ____ my breakfast.|is|are, were, have been|"Bread and butter" is taken as one dish here, so it is singular.
The number of students ____ increased.|has|have, are, were|"The number of" is singular.
Many a soldier ____ given his life.|has|have, are, were|"Many a" takes a singular verb.
The news ____ good today.|is|are, were, have been|"News" ends in s but is singular.
Mathematics ____ my favourite subject.|is|are, were, have been|"Mathematics" is the name of one subject, so it is singular.
My brother and I ____ going home.|are|is, am, was|Two people joined by "and" take a plural verb.
Either Ravi or his friends ____ to blame.|are|is, was, has|With "either ... or", the verb follows the nearer subject, "friends".
One of my friends ____ in Bhopal.|lives|live, are living, have lived|The subject is "one", which is singular.
The jury ____ given its decision.|has|have, are, were|"Its" shows that the jury acts as one group, so use a singular verb.`).map(opts),
sentences: W(`Please lend me your pen.|Imperative
Close the door quietly.|Imperative
What a beautiful sunrise it is!|Exclamatory
How brave the soldier was!|Exclamatory
Hurrah! We won the match!|Exclamatory
Where do you live?|Interrogative
Have you finished your homework?|Interrogative
Why are you late today?|Interrogative
The Earth moves round the sun.|Declarative
My sister is learning music.|Declarative
We did not go out yesterday.|Declarative
Never tell a lie.|Imperative`),
verbs: [['write', 'writes', 'wrote', 'written', 'writing', 'a letter'], ['sing', 'sings', 'sang', 'sung', 'singing', 'a song'], ['draw', 'draws', 'drew', 'drawn', 'drawing', 'a picture'], ['break', 'breaks', 'broke', 'broken', 'breaking', 'the window'], ['drive', 'drives', 'drove', 'driven', 'driving', 'the car'], ['eat', 'eats', 'ate', 'eaten', 'eating', 'the mango'], ['take', 'takes', 'took', 'taken', 'taking', 'the photos', 1], ['choose', 'chooses', 'chose', 'chosen', 'choosing', 'the winners', 1], ['clean', 'cleans', 'cleaned', 'cleaned', 'cleaning', 'the room'], ['paint', 'paints', 'painted', 'painted', 'painting', 'the walls', 1], ['open', 'opens', 'opened', 'opened', 'opening', 'the gate'], ['steal', 'steals', 'stole', 'stolen', 'stealing', 'the apples', 1]].map(([b, s, d, p, g, o, pl]) => ({ b, s, d, p, g, o, pl })),
speech: [['am tired', 'was tired', ['am tired', 'is tired', 'had tired'], 'am', 'was'], ['am reading a book', 'was reading a book', ['is reading a book', 'read a book', 'has read a book'], 'am reading', 'was reading'], ['like music', 'liked music', ['like music', 'likes music', 'will like music'], 'like', 'liked'], ['have finished the work', 'had finished the work', ['has finished the work', 'have finished the work', 'will finish the work'], 'have finished', 'had finished'], ['can swim', 'could swim', ['can swim', 'will swim', 'can swam'], 'can', 'could'], ['will help you', 'would help me', ['will help you', 'will help me', 'helps you'], 'will', 'would'], ['live in Rewa', 'lived in Rewa', ['live in Rewa', 'lives in Rewa', 'is living in Rewa'], 'live', 'lived'], ['do not know the answer', 'did not know the answer', ['do not know the answer', 'does not know the answer', 'has not known the answer'], 'do not know', 'did not know']],
tags: [['You will not be late', 'will you', ["won't you", 'are you', 'do you'], 'A negative sentence takes a positive tag with the same helping verb.'], ['She is your sister', "isn't she", ['is she', "wasn't she", "doesn't she"], 'A positive sentence takes a negative tag with the same helping verb.'], ['They have left', "haven't they", ['have they', "didn't they", "hadn't they"], 'A positive sentence takes a negative tag with the same helping verb.'], ['Nothing has been decided', 'has it', ["hasn't it", 'have they', 'is it'], '"Nothing" is negative, so the tag is positive.'], ['He plays cricket', "doesn't he", ["isn't he", 'does he', "didn't he"], 'The simple present takes "does" in the tag.'], ['You finished the work', "didn't you", ["haven't you", 'did you', "don't you"], 'The simple past takes "did" in the tag.'], ["Let's go for a walk", 'shall we', ['will we', "don't we", 'do we'], '"Let\'s" always takes the tag "shall we".'], ['He can swim', "can't he", ['can he', "couldn't he", "doesn't he"], 'A positive sentence takes a negative tag with the same helping verb.'], ['We are not late', 'are we', ["aren't we", 'were we', 'do we'], 'A negative sentence takes a positive tag.'], ['Open the window', 'will you', ['do you', "don't you", 'shall you'], 'An order or request usually takes the tag "will you".']],
orders: [[['the cadets', 'lined up', 'for their morning run', 'before sunrise'], [[0, 1, 3, 2], [3, 0, 1, 2]]], [['the old man', 'told us', 'an interesting story', 'about his village'], []], [['my friends and I', 'decided to clean', 'the school garden', 'on Saturday'], [[3, 0, 1, 2]]], [['the brave soldier', 'saved the child', 'from the flood', 'without any fear'], [[0, 3, 1, 2], [0, 1, 3, 2], [3, 0, 1, 2]]], [['to his surprise', 'the farmer found', 'a pot of coins', 'under the tree'], [[0, 1, 3, 2], [3, 1, 2, 0], [1, 2, 3, 0]]], [['our teacher', 'asked everyone', 'to plant a tree', 'on Independence Day'], [[3, 0, 1, 2]]], [['the train', 'was late', 'because of', 'heavy fog'], [[2, 3, 0, 1]]], [['if you work hard', 'you will', 'surely pass', 'the examination'], [[1, 2, 3, 0]]]],
passages: [
{ t: 'The night before the school trek, Meera packed her bag twice. The first time, she filled it with books, a torch and three sweaters, and could barely lift it. Her grandfather, who had once served in the hills, asked her to put back anything she would not use on the first day. The second bag was half as heavy, and Meera reached the top without stopping.', q: [['Why was the second bag lighter?', 'She kept only what she would use on the first day', ['Her grandfather carried part of it', 'She packed smaller sweaters', 'She left the trek early'], 'Her grandfather asked her to put back anything she would not use on the first day.'], ['In the passage, "barely" means', 'hardly', ['easily', 'bravely', 'quickly'], 'The bag was so heavy that she could only just lift it. "Hardly" has the same meaning.'], ['How did the grandfather know about packing for the hills?', 'He had served there', ['He had read a book', 'He ran a shop', 'He was a teacher'], 'The passage says he had once served in the hills.']] },
{ t: 'Every evening, Harish fills two clay bowls with water and leaves them on the wall of his shop. Sparrows come first, then squirrels, and once a tired parrot stayed for an hour. Customers used to laugh at him. Last summer, when the heat was severe, three of them placed bowls outside their own homes. Harish says nothing about it. He simply fills his bowls again.', q: [['What change did Harish bring about?', 'Others began to keep water for birds', ['Customers stopped coming', 'He opened a bigger shop', 'The birds went away'], 'Three customers placed bowls outside their own homes.'], ['In the passage, "severe" means', 'very strong', ['mild', 'pleasant', 'short'], 'Severe heat is very strong heat. That is why the birds needed water.'], ['Which word best describes Harish?', 'Quiet and caring', ['Proud and loud', 'Lazy and rude', 'Greedy and clever'], 'He helps the birds every day and says nothing about it.']] },
{ t: 'Salt was once so valuable that traders carried it across deserts for months. It kept meat and fish from spoiling at a time when there were no refrigerators. Towns grew rich where salt was found. Today a packet costs very little, and we sprinkle it without a thought. Yet a kitchen without salt still feels empty.', q: [['Why was salt so valuable in the past?', 'It kept food from spoiling', ['It was used as medicine only', 'It was hard to cook', 'It was found in every town'], 'There were no refrigerators, so salt was used to keep meat and fish fresh.'], ['In the passage, "without a thought" means', 'without noticing its value', ['with great care', 'with fear', 'in anger'], 'Salt is cheap now, so people use it without thinking about it.'], ['How do people today differ from the old traders?', 'They get salt easily', ['They never use salt', 'They carry salt across deserts', 'They pay more for salt'], 'A packet costs very little today.']] },
{ t: 'Arun was the slowest runner in his class. Instead of giving up, he wrote his time on a card after every practice. On most days the number changed by less than a second. By December the card was full, and Arun was no longer last. He did not win the race that year, but he kept the card. It showed him how far he had come.', q: [['Why did Arun keep the card?', 'It showed how much he had improved', ['It had won him a prize', 'His teacher asked for it', 'It had the names of winners'], 'The last line says the card showed him how far he had come.'], ['How much did his time change on most days?', 'By less than a second', ['By a minute', 'By an hour', 'Not at all'], 'The passage says the number changed by less than a second.'], ['What lesson does the passage give?', 'Small steps add up', ['Winning is everything', 'Practice is useless', 'Fast runners never fail'], 'Arun improved a little every day until he was no longer last.']] },
{ t: 'The old lighthouse has not guided a ship for thirty years. Boats now find their way with satellites. The village thought of pulling it down, until the schoolchildren asked to use it as a library. They carried the books up in baskets. Now its windows are lit again every evening, and people joke that it still keeps the village from losing its way.', q: [['What is the lighthouse used for now?', 'As a library', ['As a hotel', 'To guide ships', 'As a school kitchen'], 'The schoolchildren asked to use it as a library.'], ['Why is the lighthouse no longer needed by boats?', 'They use satellites', ['The sea has dried up', 'It fell down', 'No boats are left'], 'The passage says boats now find their way with satellites.'], ['Who saved the lighthouse?', 'The schoolchildren', ['The sailors', 'The police', 'A rich trader'], 'The village thought of pulling it down until the children asked for it.']] },
{ t: 'Bamboo looks like a tree, but it is a kind of grass. Some types grow more than half a metre in a single day. Its stems are hollow and light, yet strong enough to build houses and bridges. When it is cut, it grows back from the same roots. For all these reasons, many people in the north-east call it green gold.', q: [['Why is bamboo called green gold?', 'It is useful and grows back quickly', ['It is made of gold', 'It is very costly', 'It has golden leaves'], 'It is strong, light, fast-growing and grows again from the same roots.'], ['What kind of plant is bamboo?', 'A grass', ['A tree', 'A fern', 'A creeper'], 'The first sentence says it is a kind of grass.'], ['In the passage, "hollow" means', 'empty inside', ['very heavy', 'full of water', 'easily broken'], 'A hollow stem has empty space inside, which makes it light.']] }],
relations: [
[`Pointing to a man, Meena says, "He is the son of my father's father's only son." How is the man related to Meena?`, 'Brother', ['Cousin', 'Uncle', 'Father', 'Nephew'], ["Her father's father's only son is her father.", "The son of her father is her brother."]],
[`Pointing to a woman, Arun says, "She is the daughter of my grandfather's only child." How is the woman related to Arun?`, 'Sister', ['Cousin', 'Aunt', 'Mother', 'Niece'], ["His grandfather's only child is Arun's parent.", "The daughter of his parent is his sister."]],
[`A is the brother of B. B is the daughter of C. D is the father of C. How is D related to A?`, 'Grandfather', ['Father', 'Uncle', 'Brother', 'Nephew'], ['A and B are children of C.', 'D is the father of C, so D is the grandfather of A.']],
[`Rahul and Robin are brothers. Pramod is Robin's father. Sheela is Pramod's sister. How is Sheela related to Rahul?`, 'Aunt', ['Mother', 'Sister', 'Grandmother', 'Cousin'], ["Rahul and Robin are brothers, so Pramod is Rahul's father too.", "The sister of his father is his aunt."]],
[`P is the mother of Q. Q is the sister of R. R is the husband of S. How is P related to S?`, 'Mother-in-law', ['Mother', 'Sister-in-law', 'Aunt', 'Grandmother'], ["Q and R are P's children.", "S is the wife of R, so P is the mother-in-law of S."]],
[`Kavita says, "Rohan's mother is the only daughter of my mother." How is Kavita related to Rohan?`, 'Mother', ['Aunt', 'Sister', 'Grandmother', 'Cousin'], ["The only daughter of Kavita's mother is Kavita herself.", "So Kavita is Rohan's mother."]],
[`X is the son of Y. Y is the son of Z. W is the brother of X. How is Z related to W, if Z is a man?`, 'Grandfather', ['Father', 'Uncle', 'Brother', 'Nephew'], ['W and X are both sons of Y.', 'Z is the father of Y, so he is the grandfather of W.']],
[`Pointing to a photo, Vikram says, "Her brother's father is the only son of my grandfather." How is the girl related to Vikram?`, 'Sister', ['Mother', 'Aunt', 'Daughter', 'Niece'], ["The only son of Vikram's grandfather is Vikram's father.", "He is also the father of the girl's brother, and so of the girl.", 'She is his sister.']],
[`M is the wife of N. N is the brother of O. O is the mother of T. How is M related to T?`, 'Aunt', ['Mother', 'Sister', 'Grandmother', 'Cousin'], ["N is the brother of T's mother, so N is T's uncle.", 'M is the wife of N, so she is the aunt of T.']],
[`Deepa's son is the brother of Tara. How is Deepa's husband related to Tara?`, 'Father', ['Brother', 'Uncle', 'Grandfather', 'Son'], ["Tara is the sister of Deepa's son, so Deepa is her mother.", "Deepa's husband is her father."]]],
groups: [['string instruments', ['Sitar', 'Violin', 'Guitar', 'Sarod', 'Veena']], ['planets', ['Mars', 'Venus', 'Saturn', 'Jupiter', 'Neptune']], ['Indian rivers', ['Ganga', 'Narmada', 'Godavari', 'Kaveri', 'Yamuna']], ['root vegetables', ['Carrot', 'Radish', 'Turnip', 'Beetroot']], ['shapes with four sides', ['Square', 'Rhombus', 'Rectangle', 'Trapezium']], ['metals', ['Iron', 'Copper', 'Zinc', 'Silver', 'Aluminium']], ['birds', ['Crow', 'Sparrow', 'Parrot', 'Pigeon', 'Eagle']], ['insects', ['Ant', 'Mosquito', 'Butterfly', 'Beetle']], ['Indian state capitals', ['Bhopal', 'Jaipur', 'Patna', 'Lucknow', 'Chennai']], ['parts of a plant', ['Root', 'Stem', 'Leaf', 'Flower']]],
analogies: [['a person and the place of work', [['Doctor', 'Hospital'], ['Teacher', 'School'], ['Judge', 'Court'], ['Chef', 'Kitchen'], ['Farmer', 'Field'], ['Actor', 'Theatre']]], ['an animal and its young one', [['Dog', 'Puppy'], ['Cow', 'Calf'], ['Cat', 'Kitten'], ['Sheep', 'Lamb'], ['Lion', 'Cub'], ['Horse', 'Foal']]], ['a worker and the tool used', [['Carpenter', 'Saw'], ['Tailor', 'Needle'], ['Painter', 'Brush'], ['Farmer', 'Plough'], ['Barber', 'Scissors'], ['Surgeon', 'Scalpel']]], ['an animal and its home', [['Bee', 'Hive'], ['Lion', 'Den'], ['Bird', 'Nest'], ['Horse', 'Stable'], ['Spider', 'Web'], ['Rabbit', 'Burrow']]], ['a country and its capital', [['India', 'New Delhi'], ['Japan', 'Tokyo'], ['France', 'Paris'], ['Nepal', 'Kathmandu'], ['Bangladesh', 'Dhaka'], ['Egypt', 'Cairo']]], ['a force and the person who serves in it', [['Army', 'Soldier'], ['Navy', 'Sailor'], ['Air Force', 'Airman'], ['Police', 'Constable']]]],
/* sentence | answer | wrong options | why; the engine splits the wrong options at commas, or at full stops for whole sentences */
errors: W(`Each of the boys (A) / have brought (B) / his own bat. (C)|B||"Each" is singular, so it takes "has brought".
One of my friend (A) / lives in Pune (B) / with his uncle. (C)|A||After "one of" the noun is plural: one of my friends.
He is senior than me (A) / by three years (B) / in this school. (C)|A||"Senior" takes "to", not "than".
She did not went (A) / to the market (B) / yesterday evening. (C)|A||After "did not" use the first form: did not go.
The sceneries of Kashmir (A) / is very beautiful (B) / in the spring. (C)|A||"Scenery" has no plural form: the scenery of Kashmir is very beautiful.
I have finished (A) / my homework (B) / an hour ago. (C)|A||"An hour ago" needs the simple past: I finished.
If it will rain, (A) / we shall not go (B) / to the park. (C)|A||In an "if" clause use the simple present: if it rains.
He is the most tallest (A) / boy in (B) / our class. (C)|A||Do not use "most" with "tallest".
The teacher asked me (A) / that why I was late (B) / for the class. (C)|B||Do not use "that" before a question word: why I was late.
Unless you do not work hard, (A) / you will not pass (B) / the examination. (C)|A||"Unless" already means "if not": unless you work hard.
My father gave me (A) / many good advices (B) / before the match. (C)|B||"Advice" has no plural: a lot of good advice.
She sings (A) / more sweeter (B) / than her sister. (C)|B||Do not use "more" with "sweeter". Say "more sweetly".
We discussed about the plan (A) / for two hours (B) / last night. (C)|A||"Discuss" takes no preposition: we discussed the plan.
The committee reached the hall (A) / in time and (B) / started the meeting. (C)|D||All three parts are correct.
Neither Ravi nor his brother (A) / was present (B) / at the function. (C)|D||All three parts are correct. "Neither ... nor" with singular nouns takes "was".
He has been living here (A) / since ten years (B) / with his parents. (C)|B||Use "for" with a length of time: for ten years.`),
verbTypes: W(`The campers "hid" behind the rocks.|Intransitive verb||There is no object after "hid", so it is intransitive.
Riya "kicked" the ball hard.|Transitive verb||"The ball" is the object of "kicked", so it is transitive.
She "is" a brave officer.|Linking verb||"Is" joins the subject with words that describe her.
They "have" finished the work.|Auxiliary verb||"Have" helps the main verb "finished".
The baby "slept" for three hours.|Intransitive verb||"For three hours" tells how long. There is no object.
My uncle "built" this house.|Transitive verb||"This house" is the object of "built".
The soup "tastes" salty.|Linking verb||"Tastes" joins "the soup" with "salty", which describes it.
He "can" lift the box.|Auxiliary verb||"Can" helps the main verb "lift".
The sun "rises" in the east.|Intransitive verb||"In the east" tells where. There is no object.
The guard "opened" the gate.|Transitive verb||"The gate" is the object of "opened".
The boy "became" angry.|Linking verb||"Became" joins "the boy" with "angry".
We "are" waiting for the bus.|Auxiliary verb||"Are" helps the main verb "waiting".`),
modals: W(`You ____ wear a helmet while riding. It is the law.|must|may, might, could|"Must" shows a duty that cannot be avoided.
____ I come in, sir?|May|Must, Should, Need|"May" is used to ask for permission politely.
When I was young, I ____ climb any tree.|could|can, may, must|"Could" shows an ability in the past.
You ____ respect your elders.|should|might, could, would|"Should" gives advice or shows what is right.
Take an umbrella. It ____ rain in the evening.|might|must, ought, need|"Might" shows that something is possible but not certain.
I ____ buy an alarm clock today. I do not want to be late any more.|must|may, might, could|The second sentence shows that it is necessary.
We ____ to help the poor.|ought|should, must, can|"Ought" is the only modal here that is followed by "to".
My grandfather ____ to walk five miles every day when he was young.|used|would, could, must|"Used to" shows a habit in the past.
You ____ not hurry. We have plenty of time.|need|must, can, may|"Need not" means that it is not necessary.
____ you please pass me the salt?|Could|May, Must, Should|"Could you please" makes a polite request.
He ____ be at home, because the lights are on.|must|need, ought, used|"Must" shows a strong guess based on what we can see.`),
improve: W(`The flood victims "suffered of" cholera.|suffered from|suffered with, suffered by, No improvement|"Suffer" takes the preposition "from" before a disease.
This is one of the best novels that "has been written" recently.|have been written|is written, had written, No improvement|"That" refers to "novels", which is plural.
He "is knowing" the answer.|knows|has been knowing, was knowing, No improvement|"Know" shows a state, so it is not used in the continuous form.
If I "was" a bird, I would fly.|were|am, had been, No improvement|An unreal wish takes "were".
She "prefers tea than" coffee.|prefers tea to|prefers tea from, prefers tea over than, No improvement|"Prefer" takes "to".
The train "had left before" we reached the station.|No improvement|has left before, left before than, was left before|The earlier of two past actions takes "had left".
I look forward to "meet" you.|meeting|be meeting, have met, No improvement|"Look forward to" is followed by a verb with ing.
He asked me "where was I going".|where I was going|where am I going, where I am going, No improvement|In an indirect question the subject comes before the verb.
The old man "is used to live" alone.|is used to living|was used to live, use to living, No improvement|"Be used to" is followed by a verb with ing.
No sooner had he arrived "when" it began to rain.|than|then, that, No improvement|"No sooner" goes with "than".
You "had better to see" a doctor.|had better see|have better see, had better seeing, No improvement|"Had better" takes the first form without "to".
She "has been waiting for" an hour.|No improvement|is waiting since, waits for, had waiting for|The action began in the past and is still going on.`),
directed: W(`He is too naughty to listen to advice. (Remove "too")|He is so naughty that he does not listen to advice.|He is so naughty to listen to advice., He is very naughty and listens to advice., He is naughty enough to listen to advice.|"Too ... to" has a negative meaning, so use "so ... that ... not".
Only a brave man could do this. (Make it negative)|None but a brave man could do this.|A brave man could not do this., Every brave man could do this., No brave man could do this.|"Only" changes to "none but" and the meaning stays the same.
As soon as the bell rang, the students left. (Use "No sooner")|No sooner did the bell ring than the students left.|No sooner the bell rang than the students left., No sooner did the bell rang when the students left., No sooner had the bell ring then the students left.|After "no sooner" use "did" + subject + first form, and then "than".
He is rich, but he is not happy. (Use "Although")|Although he is rich, he is not happy.|Although he is rich, but he is not happy., Although he is not rich, he is happy., He is although rich but not happy.|"Although" and "but" are not used together.
Everyone loves peace. (Make it a question)|Who does not love peace?|Who loves peace?, Does no one love peace?, Why does everyone love peace?|A question with "not" keeps the positive meaning.
If you do not work hard, you will fail. (Use "Unless")|Unless you work hard, you will fail.|Unless you do not work hard, you will fail., Unless you work hard, you will not fail., Unless you will work hard, you fail.|"Unless" means "if not", so remove "not".
She is so weak that she cannot walk. (Use "too")|She is too weak to walk.|She is too weak that she cannot walk., She is too weak not to walk., She is weak too to walk.|"So ... that ... cannot" becomes "too ... to".
What a clever boy he is! (Make it a statement)|He is a very clever boy.|He is a clever boy!, Is he a clever boy?, He may be a clever boy.|"What a" shows strong feeling, so the statement uses "very".
He is a doctor and a poet. (Use "not only")|He is not only a doctor but also a poet.|He is not only a doctor and a poet., Not only he is a doctor also a poet., He is not a doctor but only a poet.|"Not only" goes with "but also".
I was not sure that it was you. (Use "doubtful")|I was doubtful whether it was you.|I was not doubtful that it was you., I was doubtful that it was not you., I was doubtful it is you.|"Not sure" and "doubtful" mean the same, so "not" is dropped.`),
formation: W(`x|Hardly had we reached the station when the train left.|Hardly we had reached the station when the train left., Hardly had we reached the station than the train left., Hardly had we reach the station when the train left.|After "hardly" the verb "had" comes before the subject, and "when" follows.
x|My uncle, who lives in Delhi, is a doctor.|My uncle, which lives in Delhi, is a doctor., My uncle, who live in Delhi, is a doctor., My uncle who lives in Delhi, he is a doctor.|Use "who" for a person, a singular verb, and only one subject.
x|Neither of the two answers is correct.|Neither of the two answers are correct., Neither from the two answers is correct., Neither of the two answer is correct.|"Neither of" takes a plural noun and a singular verb.
x|She speaks English better than her brother.|She speaks English more better than her brother., She speaks the English better than her brother., She speaks English gooder than her brother.|"Better" is already comparative, and names of languages take no article.
x|The boy whose bicycle was stolen went to the police.|The boy who bicycle was stolen went to the police., The boy whose bicycle was stole went to the police., The boy whose bicycle were stolen went to the police.|"Whose" shows that the bicycle belongs to the boy, and "was stolen" is the passive form.
x|Not only the students but also the teacher was present.|Not only the students but also the teacher were present., Not only the students but the teacher also were present., The students not only but also the teacher was present.|The verb follows the nearer subject, "the teacher".
x|He told me that he had seen the film.|He said me that he had seen the film., He told to me that he had seen the film., He told me that he had saw the film.|"Tell" takes a person directly, and "had" takes the third form.
x|Bread and milk is a healthy breakfast.|Bread and milk are a healthy breakfast., A bread and milk is healthy breakfast., Bread and milk is an healthy breakfast.|The two make one dish, so the verb is singular, and "healthy" takes "a".
x|There is hardly any water in the bottle.|There is hardly no water in the bottle., There are hardly any water in the bottle., There is hardly many water in the bottle.|"Hardly" is already negative, and "water" takes a singular verb.
x|The more you practise, the better you play.|The more you practise, you play the better., More you practise, better you play., The more you practise, the best you play.|This pattern uses "the" + comparative in both parts.`),
clauses: W(`"In the corner of the room" stood an old clock.|Adverb phrase||It has no verb of its own and tells where the clock stood.
The man "who came yesterday" is my uncle.|Adjective clause||It has a subject and a verb, and it describes the noun "man".
I know "that he is honest".|Noun clause||It has a subject and a verb, and it is the object of "know".
"When the rain stopped", we went out.|Adverb clause||It has a subject and a verb, and it tells when we went out.
She wore a dress "of blue silk".|Adjective phrase||It has no verb and describes the noun "dress".
The soldier fought "with great courage".|Adverb phrase||It has no verb and tells how he fought.
"What you said" was true.|Noun clause||It has a subject and a verb, and it is the subject of "was".
This is the house "that Jack built".|Adjective clause||It has a subject and a verb, and it describes "house".
He failed "because he was careless".|Adverb clause||It has a subject and a verb, and it tells the reason.
A girl "with long hair" won the prize.|Adjective phrase||It has no verb and describes the noun "girl".
Please wait "until I return".|Adverb clause||It has a subject and a verb, and it tells how long to wait.`),
nouns: W(`"Honesty" is the best policy.|Abstract noun||Honesty is a quality. We cannot touch it.
The "Ganga" is a holy river.|Proper noun||It is the name of one particular river.
A "herd" of elephants crossed the road.|Collective noun||It names a group taken as one.
This ring is made of "gold".|Material noun||It names a substance from which things are made.
The "soldier" saluted the flag.|Common noun||It is a name shared by all persons of the same kind.
His "bravery" won him a medal.|Abstract noun||Bravery is a quality.
The "jury" gave its decision.|Collective noun||It names a group of people taken as one.
"Mumbai" is a busy city.|Proper noun||It is the name of one particular city.
Bread is made from "wheat".|Material noun||It names a substance from which things are made.
The "teacher" praised the class.|Common noun||It is a name shared by all persons of the same kind.
A "fleet" of ships left the harbour.|Collective noun||It names a group of ships taken as one.
Her "childhood" was happy.|Abstract noun||Childhood is a state or period. We cannot touch it.`),
adjectives: W(`She has "some" milk in the glass.|Adjective of quantity||It tells how much milk there is.
"This" book is mine.|Demonstrative adjective||It points out which book is meant.
The "brave" soldier was honoured.|Adjective of quality||It tells what kind of soldier he was.
There are "seven" days in a week.|Adjective of number||It tells how many days there are.
"Which" pen do you want?|Interrogative adjective||It asks a question about the noun "pen".
"My" brother is in the Navy.|Possessive adjective||It shows whose brother is meant.
He ate the "whole" apple.|Adjective of quantity||It tells how much of the apple he ate.
"Those" mangoes are ripe.|Demonstrative adjective||It points out which mangoes are meant.
The "third" boy in the row is my friend.|Adjective of number||It tells the position of the boy.
It was a "stormy" night.|Adjective of quality||It tells what kind of night it was.
"Whose" bag is this?|Interrogative adjective||It asks a question about the noun "bag".
"Their" house is near the river.|Possessive adjective||It shows whose house is meant.`),
interjections: W(`____! We have won the match.|Hurrah|Alas, Hush, Ouch|"Hurrah" shows joy.
____! The old king is dead.|Alas|Hurrah, Bravo, Hush|"Alas" shows sorrow.
____! The baby is sleeping.|Hush|Hurrah, Alas, Bravo|"Hush" asks for silence.
____! You played very well.|Bravo|Alas, Hush, Ouch|"Bravo" gives praise.
____! I have hurt my finger.|Ouch|Hurrah, Bravo, Hush|"Ouch" shows sudden pain.
____! What a bad smell!|Ugh|Hurrah, Bravo, Hush|"Ugh" shows dislike.
____! The deal is done and we have made a good profit.|Fantastic|Alas, Ouch, Hush|"Fantastic" shows great pleasure.
____! We have lost everything in the fire.|Alas|Bravo, Hurrah, Fantastic|"Alas" shows sorrow.`),
adverbs: W(`The soldiers fought "bravely".|Adverb of manner||It tells how they fought.
He will come "tomorrow".|Adverb of time||It tells when he will come.
The children are playing "outside".|Adverb of place||It tells where they are playing.
She "often" visits her aunt.|Adverb of frequency||It tells how many times she visits.
The tea is "too" hot.|Adverb of degree||It tells how hot the tea is.
He "always" speaks the truth.|Adverb of frequency||It tells how often he speaks the truth.
The old man walked "slowly".|Adverb of manner||It tells how he walked.
I have "already" finished my work.|Adverb of time||It tells about the time of finishing.
She is "quite" sure of the answer.|Adverb of degree||It tells how sure she is.
Look "everywhere" for the keys.|Adverb of place||It tells where to look.
We "seldom" eat out.|Adverb of frequency||It tells how often we eat out.
The door closed "silently".|Adverb of manner||It tells how the door closed.`),
conditions: W(`If it rains, we ____ at home.|will stay|would stay, stayed, would have stayed|A likely condition: if + simple present, then "will" + first form.
If I had a camera, I ____ your photo.|would take|will take, took, would have taken|An unlikely condition: if + simple past, then "would" + first form.
If he had worked hard, he ____ the exam.|would have passed|will pass, would pass, had passed|A past condition: if + had + third form, then "would have" + third form.
If you heat ice, it ____.|melts|melted, would melt, would have melted|A fact that is always true takes the simple present in both parts.
If she ____ me, I would have helped her.|had asked|asked, asks, would ask|"Would have helped" shows a past condition, so use "had asked".
If I ____ you, I would accept the offer.|were|am, was being, had been|An unreal condition takes "were".
You will miss the train unless you ____.|hurry|will hurry, hurried, do not hurry|"Unless" takes the simple present and already means "if not".
If he comes, I ____ him the news.|will tell|would tell, told, would have told|A likely condition: if + simple present, then "will" + first form.
Had I known the truth, I ____ differently.|would have acted|will act, would act, had acted|"Had I known" means "if I had known", which is a past condition.
If we had more time, we ____ the fort too.|would visit|will visit, visited, would have visited|An unlikely condition: if + simple past, then "would" + first form.`),
comparison: W(`Mount Everest is the ____ peak in the world.|highest|higher, high, most high|All the peaks are compared, so use the superlative.
Iron is ____ than any other metal.|more useful|most useful, usefuller, useful|"Than" needs the comparative.
She is as ____ as her sister.|tall|taller, tallest, more tall|"As ... as" takes the positive degree.
He is the ____ of the two brothers.|elder|eldest, older than, most old|Only two are compared, so use the comparative: elder.
This road is ____ than that one.|worse|worst, bad, more bad|The comparative of "bad" is "worse".
Very few cities are as ____ as Mumbai.|big|bigger, biggest, more big|"As ... as" takes the positive degree.
Of all the players, Rohan runs the ____.|fastest|faster, fast, most fast|More than two are compared, so use the superlative.
Health is more ____ than wealth.|important|importanter, most important, importance|"More" is followed by the positive form of a long adjective.
Today is ____ than yesterday.|hotter|hottest, hot, more hot|"Than" needs the comparative.
No other girl in the class is as ____ as Meena.|clever|cleverer, cleverest, more clever|"As ... as" takes the positive degree.
It was the ____ day of my life.|happiest|happier, happy, most happiest|The superlative of "happy" is "happiest".
He has ____ money than his friend.|less|least, few, fewest|"Money" cannot be counted, and "than" needs the comparative.`),
pronouns: W(`The teacher gave Ravi and ____ a prize.|me|I, my, mine|The pronoun is the object of "gave", so use "me".
Between you and ____, he is not telling the truth.|me|I, my, myself|A preposition such as "between" takes the object form.
It was ____ who broke the glass.|he|him, his, himself|After "it was" the subject form is used in formal English.
This book is not yours. It is ____.|hers|her, she, herself|"Hers" stands alone without a noun.
You, he and ____ will go together.|I|me, my, mine|The pronoun is part of the subject, so use "I".
The girls finished ____ work on time.|their|there, them, theirs|"Their" comes before a noun and refers to "the girls".
He is taller than ____ am.|I|me, my, mine|"Am" needs a subject, so use "I".
The dog wagged ____ tail.|its|it's, it, their|"Its" shows possession. "It's" means "it is".
Let ____ solve this problem.|him|he, his, himself|"Let" takes the object form.
My parents and ____ live in Satna.|I|me, myself, mine|The pronoun is part of the subject, so use "I".`),
gender: W(`nephew|niece
wizard|witch
bachelor|spinster
duke|duchess
heir|heiress
monk|nun
stag|hind
drake|duck
gander|goose
ram|ewe
horse|mare
lord|lady
hero|heroine
landlord|landlady
bridegroom|bride
tiger|tigress`),
number: W(`child|children|childs, childrens, childes|It has its own plural form.
ox|oxen|oxes, oxens, ox|It takes "en".
mouse|mice|mouses, mices, mouse|The middle of the word changes.
knife|knives|knifes, knifes', knive|"fe" changes to "ves".
thief|thieves|thiefs, theives, thiefes|"f" changes to "ves".
roof|roofs|rooves, roofes, roof|"Roof" simply takes s.
crisis|crises|crisises, crisis, crisi|"is" changes to "es".
sheep|sheep|sheeps, sheepes, sheepen|The singular and the plural are the same.
mother-in-law|mothers-in-law|mother-in-laws, mothers-in-laws, mother-ins-law|The main word "mother" takes s.
hero|heroes|heros, heroies, hero|It takes "es".
photo|photos|photoes, photoies, photo|"Photo" simply takes s.
goose|geese|gooses, geeses, goosen|The middle of the word changes.
passer-by|passers-by|passer-bys, passers-bys, passer-bies|The main word "passer" takes s.
lady|ladies|ladys, ladyes, ladie|"y" after a consonant changes to "ies".
datum|data|datums, datas, dati|"um" changes to "a".
leaf|leaves|leafs, leafes, leave|"f" changes to "ves".`)
};
})());
