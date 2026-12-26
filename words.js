// Five letters each, in the spelling most people type. The second part is the hint.
export const WORDS = `paani|It comes out of the tap, on a good day
pyaar|Every film song is about this
dosti|What two friends have
masti|Fun that annoys the neighbours
shaam|The time for chai and pakode
subah|The time when alarms are ignored
dhoop|Free from the sun, too much in May
sabzi|Mummy asks you to buy it, then says it is old
mirch|Small, green and angry
namak|Food has no taste without it
dhaba|A place to eat on the highway
gaadi|It is always stuck in traffic
sadak|Mostly holes, joined together
bazar|Go there for one thing, return with nine
mandi|Where vegetables are sold early in the morning
kapda|Cloth, before the tailor is late with it
kurta|Worn at festivals, itchy until lunch
saree|Six yards and eleven safety pins
joota|Stolen at weddings
payal|You hear these feet before you see them
bindi|A small dot, stuck on the bathroom mirror
kajal|For eyes, and against the evil eye
laddu|Round, sweet, and never just one
barfi|A square sweet with silver on it
halwa|Sweet, hot, and full of ghee
kheer|Rice and milk, on a very good day
lassi|A drink that puts you to sleep
nimbu|It hangs with seven chillies
pyaaz|It makes you cry twice: cutting and paying
gobhi|It goes with aloo
methi|Bitter leaves, good parathas
palak|Paneer’s green friend
poori|It comes out of the oil like a balloon
thali|One plate with everything on it
belan|Rolls rotis, scares husbands
haldi|Yellow, and the cure for everything
jeera|Small brown seeds that jump in hot oil
rasoi|The room with the best smell
kursi|Politicians fight for it, uncles sleep in it
kamra|A room
ghadi|It is on your wrist and you are still late
kitab|It smells good and you will read it one day
kalam|Everybody borrows it, nobody returns it
gulab|A flower, or half of a sweet
kamal|A flower that grows in mud
kutta|He sleeps in the middle of the road
billi|If she crosses the road, you wait
gadha|An animal, and what teachers call you
ghoda|The groom sits on it and looks worried
bakri|She eats your homework
murga|Your alarm clock in the village
titli|A flower that flies
saanp|It is probably a rope
bhalu|He is big, brown and likes honey
badal|They arrive, look dark, and leave
taara|You see one at night, if there is no smoke
suraj|He works every day and never takes a holiday
rasta|Ask three people for it, get four answers
safar|The long way, with aloo poori
mausi|Mummy’s sister
dulha|He arrives two hours late on a horse
tabla|Two drums and ten fast fingers
sitar|Many strings, many years of practice
gaana|You sing it in the bathroom
naach|What everybody does in front of the baraat
rakhi|A thread that costs brothers money
gussa|What Mummy feels when the milk boils over
hansi|It comes in class at the wrong time
sapna|It ends when the alarm rings
neend|It comes at 3 pm, never at 11 pm
jaldi|“Come fast!”, said very slowly
aaram|What you do on Sunday
paisa|It does not grow on trees, says Papa
udhar|Taken with a smile, returned never
sasta|The best price
hisab|The shopkeeper does it on a piece of paper
dukan|A shop
chori|What happens to a slipper outside a temple
bahar|Outside
andar|Inside
bartan|SKIP
jhoot|“I am five minutes away”
sachi|“Really?”, in one word
kaala|The colour of a cat, or money
peela|The colour of haldi and taxis
neela|The colour of the sky and pens
safed|The colour of a kurta before Holi
chaar|One more than teen
paanch|SKIP
aadha|Half
poora|All of it
bukar|SKIP
dawai|Bitter, twice a day after food
nazar|Black dot on the baby’s cheek, against this
kismat|SKIP
jaadu|A trick, or a blue alien in a film
raaja|He lives in a palace
kahani|SKIP
bijli|It goes away when the match is close
pankha|SKIP
matka|It keeps water cool without electricity
diyas|Small lamps, on Diwali night
aangan|SKIP
chaat|Sweet, sour, spicy, and eaten standing
momos|Steamed, and only good with red chutney
bhaji|It comes with pav
kulfi|Ice cream on a stick, before ice cream
rabdi|Milk, boiled until it gives up
maida|White flour that Mummy warns you about
besan|Flour for pakode, and for the face
papad|It breaks loudly in a quiet room
achar|It sits in the sun on the terrace
sabun|It becomes thin, and then joins a new one
balti|It is under the tap in every bathroom
jhadu|It sweeps, and it flies at cockroaches
gamla|A plant lives in it
patta|It falls from the tree
jhula|Swings in the garden, always taken
gilli|It goes with danda
ludo|SKIP
lattu|It spins on a string
carom|Coins, a queen, and powder on the board
dangal|SKIP
kabir|He wrote two-line poems that are in every exam
nadi|SKIP
pahad|It is high, cold and full of tourists
jheel|A lake
kinara|SKIP
barso|SKIP
kaanch|SKIP
lakdi|Wood
sikka|A small round piece of money
bheed|Everybody, in the same train
khana|“Have you had this?”, asks everybody
galti|What you did, but will not admit
baari|“It is my ___ now!”
jhola|A cloth bag, before plastic
chata|SKIP
pagal|What love makes people, in films
seedha|SKIP
teekha|SKIP
meetha|SKIP
khata|SKIP
garam|How chai should be
thand|Reason to stay in the blanket
mitti|It smells wonderful after the first rain
patli|How a dosa should be
mehek|SKIP
raaz|SKIP
naala|It overflows in July
chaku|It cuts vegetables
kaptan|SKIP
kheti|A farmer’s work
fasal|It is cut in April, with dancing
gehu|SKIP
bhoot|He lives in the tree behind the school
tohfa|Wrapped in shiny paper, probably a dinner set`.split('\n').map((l) => l.split('|')).filter(([w, h]) => w.length === 5 && h !== 'SKIP');
