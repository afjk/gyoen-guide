// English companion to points.js and dialogue.js. Keep the numbered points,
// photos, source URLs, trail stops and elevation data on the same objects.
// Place names follow the National Gardens Association map where space allows.
// https://fng.or.jp/shinjuku/pdf/en/gyoen_map_en.pdf
;(() => {
  'use strict'
  if (window.guideLang !== 'en') return
  const {points, faq, guide} = window

  // Each row starts with the visitor’s question. The four
  // follow-ups use the existing detail, why, look and season card keys.
  function stop(number, name, kana, alias, fact, [introQuestion, intro], ...followUps) {
    const p = points[number - 1]
    Object.assign(p, {name, kana, alias, fact, introQuestion, intro,
      qs: followUps.map(([title]) => title),
      match: followUps.map(([, pattern]) => pattern.source)
    })
    followUps.forEach(([, , answer], i) => { p[guide.keys[i + 1]] = answer })
    p.photoCredit.credit = '©Shinjuku Gyoen National Garden Office'
  }

  stop(1, 'Shinjuku Gate', 'Shinjuku Mon', ['Shinjukumon', 'Shinjuku entrance'],
    'The view across the lawn extends all the way to the rose beds.',
    ['What can I see from Shinjuku Gate?',
     'How far into the garden can you see from Shinjuku Gate? The designers left a clear line of sight across the lawn to the rose beds in the east.'],
    ['What is the little building by the gate?', /guard|gatehouse|gatekeeper|little building|small building/,
     'The gatekeepers once worked in that little house. Built in 1927, it combines Japanese and Western design. Look for its twin by Okido Gate.'],
    ['Was this the main gate?', /main gate|main entrance|original gate|imperial guests/,
     'The imperial family and their overseas guests used the main gate at the eastern end. When the garden opened to the public, visitors began using Shinjuku, Okido and Sendagaya gates.'],
    ['How can I trace the vista?', /vista|sight line|line of sight|long view/,
     'On the map, draw an imaginary line from Shinjuku Gate across the lawn of the Landscape Garden to the Formal Garden. That long view framed by trees is called a vista.'],
    ['What turns yellow at Shinjuku Gate?', /ginkgo|yellow|golden|autumn|fall|winter/,
     'From late autumn into early winter, the ginkgo leaves turn yellow. On a sunny day, compare the color of the fallen leaves with the light shining through the ones overhead.'])

  stop(2, 'Mother and Child Woods', 'Haha to Ko no Mori',
    ['Mother and Child Forest', 'Mother and Child Wood', 'Hahato Kono Mori', 'the woods', 'the forest'],
    'You can hear a little stream under the rustle of the leaves.',
    ['What can I hear in the Mother and Child Woods?',
     'Try standing still for a moment in the Mother and Child Woods. Can you pick out the sound of a stream and leaves brushing together above you, even with the city so close?'],
    ['What are those spikes in the ground?', /root|spike|cypress|knob|knees|sticking out/,
     'Beside the outer path from Shinjuku Gate, look for what seem to be tiny towers around a tree. They are parts of the roots of a bald cypress that grow up into the air.'],
    ['Who were the woods planted for?', /child|kids|when|created|planted|built|purpose/,
     'The woods were created in 1985 so that city children could meet the insects and wildflowers around them. Try looking at the forest from the height of a small child.'],
    ['How can I spot signs of insects?', /insect|bug|chew|holes|bitten/,
     'Pick out a leaf you can see from the path. Follow its edge with your eyes. A round hole or a ragged bite can tell you where an insect had lunch.'],
    ['How do I spot birds in winter?', /bird|winter|song|call/,
     'Once the leaves fall, you can see small birds hopping from branch to branch. When you hear a call, stay still and give the bird time to move.'])

  stop(3, 'Japanese Garden', 'Nihon Teien',
    ['Japanese Traditional Garden', 'Traditional Japanese Garden', 'Japanese style garden', 'Nihonteien'],
    'The view through the trees changes as you follow the pond.',
    ['How should I explore the Japanese Garden?',
     'Choose a landmark across the pond in the Japanese Garden. As you follow the path, watch it disappear behind the trees and come back into view in a surprising place.'],
    ['What was here before the garden?', /hunt|duck|before|history|original|used for|meiji/,
     'In the Meiji era, the imperial family hunted ducks here. Their rest house was the forerunner of the Rakuu-tei Tea House in the plum grove.'],
    ['What is a stroll garden?', /stroll|style|design|layout|pond garden/,
     'In a stroll garden, a path leads you around a pond. A bend in the shore or a stand of trees hides part of the view, so there is always another scene to discover.'],
    ['How does the view change at the bridge?', /bridge|crossing|viewpoint/,
     'Notice the view as you cross a bridge. Then look back at it from the bank. The place where you stood is now part of the picture.'],
    ['How can one plant have so many flowers?', /chrysanthemum|plant|hundreds|november|ozukuri/,
     'At the annual chrysanthemum show in November, look for displays called ozukuri. Follow the stems down from hundreds of blooms. Gardeners have trained all those branches from one plant.'])

  stop(4, 'Taiwan Pavilion', 'Kyu Goryotei',
    ['Taiwanese Pavilion', 'Taiwan Building', 'Taiwan Kaku', 'Kyu Goryo Tei', 'Goryotei', 'the pavilion'],
    'The two ends of the red roof curve up toward the sky.',
    ['What is the Taiwan Pavilion?',
     'Follow the white eaves by the pond and see how the red roof curves up at both ends. The Taiwan Pavilion was designed as a cool place to rest on a summer walk.'],
    ['Where did the wood come from?', /material|wood|timber|cedar|cypress|pillar|ceiling|minnan|style/,
     'The design draws on the Minnan style of Chinese architecture found in Taiwan. The wood came from Taiwan, too. The columns are cedar and the ceiling is cypress.'],
    ['Why was the pavilion a gift?', /gift|wedding|marriage|who|why|when.*built|when.*presented|taiwanese/,
     'Japanese residents of Taiwan commissioned the pavilion to celebrate the marriage of the crown prince, who later became Emperor Showa. They presented it in 1927.'],
    ['What do the words on the round window mean?', /round|window|inscription|words|writing|characters|fish/,
     'The four characters describe fish leaping out of the water, an image used to praise the emperor. Look through the circle and see how it frames the far side of the pond.'],
    ['Which tree turns yellow by the red roof?', /autumn|fall|yellow|tree|sweetgum|leaves/,
     'In late autumn, look up at the large sweetgum nearby. Each leaf has three pointed lobes. See how the yellow leaves stand out against the red roof.'])

  stop(5, 'Upper Pond', 'Kami no Ike', ['Kaminoike', 'upper lake'],
    'On a still day, the arch of the bridge and its reflection form a ring.',
    ['What should I look for at Upper Pond?',
     'Upper Pond lies at the heart of the Japanese Garden. On a calm day, look for the arch of the bridge reflected in the water. Can you see the two curves meet?'],
    ['Which birds shelter at the far end?', /mandarin|duck|bird|shelter/,
     'Shy mandarin ducks sometimes rest at the far end of the pond. Let your eyes adjust to the darker patches of water under the overhanging branches.'],
    ['Why does that flower grow under the grass?', /why|root|parasit|photosynth|feed/,
     'The little pipe-shaped flower near the bridge cannot make food from sunlight. It draws nutrients from the roots of plants such as silver grass. That is why it grows so close to them.'],
    ['Where can I see the reflection of the bridge?', /reflection|where.*bridge|side view|rippl|breeze/,
     'From a path with a side view of the bridge, watch the water beneath it. A breeze makes the reflected bridge tremble. Which part of the outline comes back first when the wind drops?'],
    ['What blooms among the silver grass?', /grass|flower|bloom|summer|autumn|fall|pipe/,
     'From summer into early autumn, a flower shaped like an old tobacco pipe may appear at the base of the silver grass. Later in autumn, look for the feathery grass heads glowing in the sun.'])

  stop(6, 'Rakuu-tei Tea House', 'Rakuutei',
    ['Raku Tei', 'Rakutei', 'Rakuu Tei', 'Raku Tei Tea House', 'teahouse', 'tea house', 'tea room'],
    'Plum trees surround the tea house.',
    ['Where is the Rakuu-tei Tea House?',
     'Look among the plum trees for the straight roof of the Rakuu-tei Tea House. Even when there are few flowers, you can see how each branch bends in a different way against that line.'],
    ['How old is the tea house?', /when.*(?:built|made|opened)|\bage\b|\bold\b|built|year|history/,
     'The first rest house here was built in 1881. The tea house you see among the plum trees today dates from 1987.'],
    ['Why did the imperial family rest here?', /why|purpose|rest house|duck|hunt|imperial/,
     'In the Meiji era, the imperial family hunted ducks around here. They needed somewhere to rest between hunts. Can you imagine the waterside they looked out on?'],
    ['What shapes can I find in the plum branches?', /branch|shape|trunk|twig|eaves/,
     'Trace a plum branch out from the trunk. Look for fine, straight shoots rising from thick, knobby wood. The eaves behind them make even the thinnest tips easy to see.'],
    ['What else blooms with the plums?', /flower|blossom|yellow|bloom|spring|winter|scent/,
     'White and pink plum blossoms open from late winter into early spring. If you catch their sweet scent, look down as well. You may see the yellow flowers of spring adonis near the tea house.'])

  stop(7, 'Middle Pond', 'Naka no Ike', ['Nakanoike', 'middle lake', 'central pond'],
    'This is the largest of the three ponds.',
    ['What makes Middle Pond stand out?',
     'Middle Pond is the largest of the three ponds at Shinjuku Gyoen. Pick a tree on the far bank and find it again in the water. In spring, cherry blossoms spread across the surface.'],
    ['Where can I see weeping cherries?', /weep|droop|cherr|blossom|spring/,
     'In spring, try the path near the bridge. Up close you can see individual blossoms. A little farther away, the fine branches hang together like a curtain of flowers.'],
    ['Why do the reflections shimmer?', /why|reflect|shimmer|wobble|mirror/,
     'Still water reflects the opposite bank like a mirror. When ripples form, each little slope reflects something different, breaking the outline of a tree into tiny pieces.'],
    ['What happens when a bird swims past?', /wake|swim|wave|rippl|branch tips|waterbird/,
     'Try to see both the tip of a branch and its reflection at once. If a bird swims by, follow the waves behind it. The view starts to sway just where each wave passes.'],
    ['What are those round shapes in winter?', /winter|round|duck|bird/,
     'Ducks come here to rest in winter. Look carefully at the round shapes floating on the water. A duck may have turned its head and tucked its bill into the feathers on its back.'])

  stop(8, 'Lower Pond', 'Shimo no Ike', ['Shimonoike', 'lower lake'],
    'The tall, pointed tree on the island is a dawn redwood.',
    ['What is that tall tree at Lower Pond?',
     'On the island in Lower Pond, look for a tree that tapers to a point high in the sky. It is a dawn redwood, a species once thought to have vanished from the earth.'],
    ['Where did the island tree come from?', /where.*from|origin|california|seedling|planted|when|america/,
     'In 1950, the University of California sent two dawn redwood seedlings to Shinjuku Gyoen. The tree on the island is thought to have grown from one of them.'],
    ['Why is it called a living fossil?', /fossil|extinct|vanish|china|rediscover/,
     'People first knew the dawn redwood from fossils. They thought the species was extinct until living trees were found in China. That is how it came to be called a living fossil.'],
    ['How can I pick out the redwood?', /spot|find|identify|shape|triangle|recognize|where.*tree/,
     'Follow the line where the trees meet the sky. The dawn redwood makes a tall, narrow triangle. On a still day, you may spot a second triangle pointing down into the water.'],
    ['How do the colors change at Lower Pond?', /spring|autumn|fall|december|colou?r|season/,
     'In spring, reflections of fresh maple leaves turn the pond green. Late in autumn, the dawn redwood takes on the color of black tea. Some years that color lasts into December.'])

  stop(9, 'Avenue of London Planes', 'Puratanasu Namiki',
    ['Plane Tree Avenue', 'Plane Trees', 'London Plane Trees', 'London Planes', 'Platanus Avenue', 'Platanus', 'the avenue'],
    'A step to one side brings hidden trees into view.',
    ['What can I see along the Avenue of London Planes?',
     'Look down the avenue from one end, where the trunks line up in a single row. Take a step sideways. How many trees were hiding behind the first one?'],
    ['What kind of trees are these?', /kind|species|variety|type|seed|platanus|london plane tree/,
     'Most of the plane trees here are London planes. During the Meiji era, the garden grew plane trees from imported seeds. Trees raised here spread across Japan.'],
    ['Why are the trees all the same shape?', /why|prun|trim|shape|same|uniform/,
     'Gardeners prune the avenue every year. Near Shinjuku Gate, a plane tree from the same era spreads its branches wide. See how much the shape depends on its care.'],
    ['How can I see the depth of the avenue?', /depth|distance|perspective|sideways/,
     'Line up the trunks and take one step to the side on the path. The nearest trees seem to move a long way. The distant ones barely move at all.'],
    ['What can I see after the leaves fall?', /leaves|autumn|fall|winter|bare|yellow|golden/,
     'In autumn, look up at the yellow leaves, then down at the great leaves piled on the path. In winter, the bare branches stand out against the sky, showing the marks of years of pruning.'])

  stop(10, 'Formal Garden', 'Seikeishiki Teien',
    ['French Garden', 'French Formal Garden', 'formal flower garden', 'rose beds', 'rose garden'],
    'Rows of trees frame the rose beds on either side.',
    ['How is the Formal Garden laid out?',
     'From above, you can pick out the center of the Formal Garden by the clipped trees on the lawn. Rose beds and rows of trees repeat the same pattern on both sides.'],
    ['How many kinds of roses grow here?', /how many|number of|variet|kinds|types|petals/,
     'There are about 500 rose bushes in roughly 100 varieties. Look closely at their shapes. Some have pointed petals, others have rounded tips, and some flowers form a deep cup.'],
    ['Why is the garden symmetrical?', /symmetr|mirror|balanced|design|axis|match/,
     'The same shapes repeat on either side of a central line. This makes the edges of the lawns and flower beds stand out and draws your eye straight into the distance.'],
    ['What are the green shapes on the lawn?', /topiary|trim|clipp|central|middle|green shapes|center|centre/,
     'Look for trees clipped into decorative shapes in the middle of the lawn. The art of shaping branches and leaves this way is called topiary. From a distance they look like green sculptures.'],
    ['When are the roses at their best here?', /when|season|spring|autumn|fall|scent|bloom/,
     'The roses are at their best twice a year, in spring and autumn. In autumn, the colors deepen. As you pass the beds, see where you first catch their scent.'])

  stop(11, 'Landscape Garden', 'Fukeishiki Teien',
    ['English Garden', 'English Landscape Garden', 'landscaped garden', 'central lawn', 'great lawn'],
    'Large trees stand far apart on the wide lawn.',
    ['How tall are the trees in the Landscape Garden?',
     'Choose one of the big trees scattered across the lawn of the Landscape Garden. From a distance, a tree can look quite small until you spot someone standing beside it.'],
    ['Who designed this view?', /designer|designed|martinet|fukuba|paris|when.*built/,
     'The French designer Henri Martinet planned this view. The horticulturist Hayato Fukuba asked him to design the garden during a visit to Paris. By 1906 the main layout was in place.'],
    ['Why does the lawn feel so wide?', /wide|spacious|open|vista|size|long view|how big/,
     'Look beyond the lawn. The designers kept an open view from the Formal Garden in the east all the way across the grass toward Shinjuku Gate. Several gardens become one continuous scene.'],
    ['Which tree is a symbol of the garden?', /symbol|tallest|how tall|height|shadow|which tree/,
     'Look for the tulip tree, a symbol of Shinjuku Gyoen. It stands over 30 meters tall. Follow it from the foot of the trunk to the highest branch, then find the edge of its shadow on the grass.'],
    ['When does the tulip tree flower?', /flower|bloom|may|spring|tulip tree/,
     'Around the holidays in early May, the tulip tree bears yellow-green flowers shaped like tulips. They blend into the leaves. Look for little cups facing upward at the tips of the branches.'])

  stop(12, 'Old Imperial Rest House', 'Kyu Yokan Gokyusho',
    ['Old Imperial Resthouse', 'Imperial Rest House', 'Former Imperial Rest House', 'Western Rest House', 'Kyu Gokyu Sho', 'Kyu Gokyusho', 'old rest house', 'clubhouse'],
    'The deep blue-green trim around the roof marks the old rest house.',
    ['What was the Old Imperial Rest House for?',
     'Look for a low building with a deep blue-green line around the roof. Built in 1896, it gave the emperor and the imperial family a place to rest during visits to the greenhouse.'],
    ['What sports did people play here?', /clubhouse|sport|golf|tennis|use[ds]|office/,
     'In the Taisho era, the garden had a golf course and tennis courts. This building became the clubhouse. After the war, it served as the garden office for many years.'],
    ['Why is this house so valuable?', /valuable|important|surviv|raid|war|designat|heritage|historic/,
     'It survived the air raids of 1945 and gives us a glimpse of the imperial garden in the Meiji era. In 2001 Japan designated it an Important Cultural Property.'],
    ['How can I recognize the architectural style?', /style|wood|stick|architecture|roof|trim|america/,
     'Follow the edge of the roof, then look down at the pattern of narrow pieces of wood. Those strong lines are a feature of the American Stick Style used in this building.'],
    ['What blooms on the lawn in March?', /spring|march|flower|bloom|elm/,
     'Look for the Japanese elm on the lawn in front. It is common in northern Japan and rare in the Kanto region. Around the middle of March, this enormous tree produces tiny flowers.'])

  stop(13, 'Greenhouse', 'Dai Onshitsu',
    ['Green House', 'Great Greenhouse', 'Large Greenhouse', 'Glasshouse', 'Conservatory', 'Daionshitsu'],
    'More than a thousand kinds of plants grow inside.',
    ['What can I see in the Greenhouse?',
     'The glass greenhouse near Okido Gate holds more than a thousand kinds of plants. As you pass from tropical waters to dry habitats, see how the leaves change in size and thickness.'],
    ['When was the first greenhouse built?', /when.*(?:built|opened)|how old|history|first|orchid|heated|how long/,
     'The first glass greenhouse was built in 1875, when this was an agricultural research station. Later, gardeners raised orchids in heated greenhouses. They even bred an orchid named after Shinjuku.'],
    ['Why grow rare plants here?', /rare|endangered|conserv|protect|wild|extinct|threaten/,
     'Some plants here have become scarce in the wild. By raising them away from their original habitats, the garden helps these threatened species survive for future generations.'],
    ['What are the big round leaves on the pond?', /lily|lilies|round|float|big leaves|giant|pond/,
     'Look at the rim of each round leaf on the central pond. If the edge turns up like a tray, it may be a giant water lily. Compare the size and the rim with the smaller lily pads nearby.'],
    ['What is the Greenhouse like in winter?', /winter|cold|tropical|warm|season/,
     'Before you go in, take a good look at the bare branches outside. Notice the change in the air as you enter, then look up at the thick layers of green above you.'])

  stop(14, 'Tamamo Pond', 'Tamamo Ike', ['Tamamoike', 'Tamamo no Ike', 'Tamamo Lake', 'Tamamo'],
    'The pond preserves part of the Naito family garden from the Edo era.',
    ['What makes Tamamo Pond special?',
     'At Tamamo Pond near Okido Gate, you can still see traces of a garden from the Edo period. The Naito family, who ruled the Takato domain, built a garden called Tamagawa-en around this pond.'],
    ['Could ordinary people visit this garden?', /ordinary|people|public|visitor|built|completed|when|edo/,
     'The garden was completed in 1772, with valleys and small hills made by hand. The family is said to have opened their private garden to the public at certain times of the year.'],
    ['Where did the water come from?', /canal|aqueduct|water supply|tamagawa|where.*water|source/,
     'The Tamagawa aqueduct carried water to the city of Edo. Surplus water fed the garden. Its name, Tamagawa-en, recalls that link between the busy city and this quiet pond.'],
    ['Where can I get a good view of the pond?', /view|bank|bridge|shore|look|see the pond/,
     'Follow the shoreline with your eyes as it curves toward you and back into the trees. If you can see the bridge on the far side, move a little along the path. How much of the bridge can you see now?'],
    ['How do the cherries link this pond to Takato?', /spring|cherr|takato|kohigan|blossom/,
     'In spring, look for the Takato Kohigan cherry by the pond. Its name comes from Takato, the distant place ruled by the Naito family who once had their home here.'])

  stop(15, 'Cherry Tree Area', 'Sakura Enchi',
    ['Cherry Blossom Area', 'Cherry Grove', 'Cherry Orchard', 'Cherry Blossom Garden', 'Sakura Enchi', 'Sakuraenchi'],
    'Somei Yoshino flowers have five petals, while Ichiyo flowers have many layers.',
    ['What should I look for in the Cherry Tree Area?',
     'Take a close look at a single blossom. Somei Yoshino has five petals. Ichiyo has layer upon layer. Two trees that look the same shade of pink from a distance can have very different flowers.'],
    ['What is the little green leaf in the flower?', /green leaf|one leaf|pistil|center|centre|ichiyo mean|inside/,
     'Ichiyo means one leaf. Look in the middle of the flower for something like a tiny green leaf. It is part of the flower itself, a pistil that has changed shape.'],
    ['Why are there so many cherry varieties?', /why|variet|imperial|parties|history|collection/,
     'One reason was the imperial cherry blossom viewing party. Trees came from all over Japan for the event. Ichiyo was one of the varieties the hosts especially wanted their guests to see.'],
    ['Which leaves wrap cherry rice cakes?', /cake|rice|mochi|oshima|edible|salt/,
     'Look for white flowers and pale green leaves opening at the same time. You may be looking at an Oshima cherry. Its salted leaves wrap the sweet rice cakes called sakura mochi.'],
    ['Can I see both sorts of cherry on the same day?', /together|both|same day|when|spring|april|march|bloom/,
     'Somei Yoshino usually blooms in late March, followed by double cherries in April. Some years, you can see Somei Yoshino in full bloom just as the first Ichiyo flowers open.'])

  stop(16, 'Maple Hill', 'Momiji Yama', ['Momijiyama', 'Momiji Hill', 'Maple Mountain'],
    'The maples here are among the last trees in the garden to change color.',
    ['How can I find Maple Hill?',
     'From the bank of Lower Pond, look up beyond the trees. The maples rising in layers on a small slope mark Maple Hill, one of the last places in the garden to show its autumn colors.'],
    ['Which gate is closest to Maple Hill?', /gate|entrance|walk|how far|minutes|near|closest/,
     'Maple Hill is at the far end of the garden from Shinjuku Gate. From Sendagaya Gate, it takes about five minutes on foot along the outer path.'],
    ['Why do so many colors overlap?', /why|layers|overlap|different colou?r|lime green/,
     'On the slope, branches of one tree appear above those of the next. Each tree changes color at its own pace. Look for patches of yellow-green showing through the red leaves.'],
    ['How can I find leaf silhouettes?', /light|silhouette|shadow|sun|see through/,
     'Find a branch with sunlight coming through it. Look up from below. Compare a single leaf with a spot where two leaves overlap and a darker outline appears.'],
    ['Can I still see autumn leaves in December?', /december|when|late|season|autumn|fall|spring/,
     'Some years the maples reach their peak as late as the middle of December. In spring, look up the same slope to see light shining through the young leaves.'])

  stop(17, 'Azalea Hill', 'Tsutsuji Yama', ['Tsutsujiyama', 'azalea mound', 'azaleas'],
    'Gardeners shape each round bush by hand.',
    ['What grows on Azalea Hill?',
     'Near Middle Pond, round bushes rise one after another on Azalea Hill. Spring flowers cover the curves in red and pink. Gardeners shape each of those curves.'],
    ['How do gardeners shape the bushes?', /how.*(?:shape|round|trim|clip|prune)|rake|tools|machine|mold/,
     'They use a large trimmer for the rough shape, then a smaller one to round it off. Finally they rake out cut leaves and twigs so that mold cannot grow among the branches.'],
    ['Why prune right after flowering?', /why|bud|after.*flower|when.*(?:trim|cut|prune)/,
     'Azaleas start forming next year’s flower buds soon after the blossoms fade. If the gardeners wait too long to trim the branches, they risk cutting off those new buds.'],
    ['What can I see when there are no flowers?', /no flowers|without|green|shade|shadow|bare/,
     'Stand back a little and look for a narrow shadow between two bushes. Even without flowers, you can pick out the curves just from the different shades of green.'],
    ['Which azaleas flower first?', /first|order|spring|april|bloom|pink/,
     'Early in spring, look for the wide branches and pink flowers of the Mitsuba azalea. Around the middle of April, the round bushes begin to bloom in turn.'])

  stop(18, 'Kids Area', 'Kodomo Hiroba',
    ['Children’s Area', 'Children’s Playground', 'Kids Playground', 'playground', 'children’s lawn', 'Kids Plaza'],
    'A row of slender dawn redwoods stretches high above the lawn.',
    ['What can I see at the Kids Area?',
     'Can you find the tops of the dawn redwoods in the Kids Area? Try looking from under a tree and then from the far side of the lawn. Which gives you a better view?'],
    ['What can children play with?', /equipment|toy|ball|play with|rope|baseball|soccer|allowed/,
     'Children of elementary school age or younger may use jump ropes and soft rubber balls made for toddlers, as long as others are safe. Soccer balls, other hard balls and baseball equipment are prohibited.'],
    ['How does a tree look from farther away?', /far|distance|closer|height|tall|top/,
     'Up close, you have to tilt your head right back to find the top. From the edge of the lawn, you can see the whole tree at once and compare its height with its neighbor.'],
    ['Can I play a game with the shadows?', /game|shadow|guess/,
     'Choose the tip of a shadow on the grass. Can you guess which tree it belongs to? Trace it back to the trunk with your eyes. Overlapping branches make this harder than it sounds.'],
    ['Where can I spot red berries in winter?', /winter|berries|fruit|holly|bird/,
     'Look up through the branches of the round leaf holly. You may spot small red berries hidden behind the green leaves. They are a winter feast for birds.'])

  stop(19, 'Imitation Wooden Bridge', 'Giboku Bashi',
    ['Gibokubashi', 'Giboku Bridge', 'Imitation Wood Bridge', 'Wooden Bridge', 'Faux Wood Bridge', 'concrete bridge'],
    'The branches in the railing are made of concrete.',
    ['What is unusual about the Imitation Wooden Bridge?',
     'Look at the railing near Lower Pond and Maple Hill. It looks like a tangle of twisting branches. Every one of those branches is made of concrete.'],
    ['When was the bridge built?', /when|how old|history|year|first|built/,
     'The bridge dates from 1905. It is said to be the first bridge in Japan with railings made to look like natural branches.'],
    ['How did they make concrete look like wood?', /how.*(?:wood|made|make|concrete)|made of|material|bark|mold|real wood/,
     'The builders used molds to give the concrete the rough texture of bark. Look where a twig forks away from a thicker branch. Which way do the grooves run?'],
    ['Can I compare the railing with real branches?', /compare|real branch|real tree|align|line up|through/,
     'Look through a gap in the railing at a tree on the far bank. Can you line up one of the concrete branches with a real one beyond it?'],
    ['What can I see from the bridge in autumn?', /autumn|fall|reflection|colou?r/,
     'In late autumn, look toward Lower Pond as the trees along the water change color. When the wind dies down, you may see a second set of autumn colors through the gaps in the railing.'])

  stop(20, 'Old Okido Gatehouse', 'Kyu Okido Mon Eisho',
    ['Former Okido Gatekeepers House', 'Old Okido Gatekeepers House', 'Okido Guardhouse', 'Okido Gate House', 'Okido Gatehouse', 'Okido Gatekeeper'],
    'Windows project from both sides of this former gatehouse.',
    ['How can I recognize the Old Okido Gatehouse?',
     'By Okido Gate, look for a small house with windows jutting out on both sides. If you were the gatekeeper, which window would you choose to look out of?'],
    ['What did the gatekeeper do here?', /purpose|used for|who|work|guard|duty|gatekeeper do/,
     'This was the gatekeeper’s post. Follow the windows around the corner from the front to the side. From here, the gatekeeper could watch people coming and going.'],
    ['Is there another gatehouse like this one?', /when|\bold\b|year|built|twin|another|similar|shinjuku|history/,
     'In 1927, gatehouses were built here and by Shinjuku Gate. Both survive. You can compare them by coming in through one gate and leaving through the other.'],
    ['Where do Japanese and Western styles meet?', /architecture|style|western|japanese|tile|design|pattern/,
     'Look at the roof tiles, then at the pattern of diagonal lines under the windows. The roof is Japanese in style, and the windows below it are Western.'],
    ['What do the winter shadows reveal?', /winter|sun|shadow|eaves|light/,
     'On a sunny winter day, follow the shadow of the eaves. The line between the bright wall and the shaded windows shows you which parts of the building project outward.'])

  function topic(key, title, pattern, text) {
    Object.assign(faq.find(f => f.key === key), {title, match: pattern.source, text})
  }

  topic('reservation', 'Do I need to book for cherry blossom season?',
    /\b(?:reservations?|reserve|booking|book ahead|book in advance|advance booking|timed entry)\b/,
    'Some dates in cherry blossom season may require advance booking, especially weekends and public holidays. Dates and time slots can change each year. Check the official notices before your visit.')
  topic('closed', 'Which days is the garden closed?',
    /\b(?:closed on|days? off|(?:which|what) days?.*(?:closed|open)|closed days?|mondays?|new year|year end|holidays?|when is .*closed|when are .*closed)\b/,
    'The garden usually closes on Mondays, or the next weekday if Monday is a holiday. It opens daily from March twenty fifth to April twenty fourth and November first to fifteenth. The year-end break runs from December twenty ninth to January third. Check the official calendar for nearby closure dates.')
  topic('hours', 'When is the last entry?',
    /\b(?:hours?|times? .*(?:open|close|closed|enter|entry)|opening|close|closes|closing|last entry|last admission|how late|open until|opens?|closed)\b/,
    'The garden usually opens at nine in the morning. Last entry is at four in the afternoon from October first to March fourteenth. The rest of the year it is at five thirty, except from June eleventh to July thirty first, when it is at six thirty. The garden closes half an hour later. Facilities have their own hours.')
  topic('fee', 'How much does admission cost?',
    /\b(?:costs?|prices?|fees?|how much(?! time)|admission|pay|payment|free entry|free admission|is it free|tickets?|suica|pasmo|discounts?|ic card)\b/,
    'Admission is 500 yen for adults and 250 yen for people aged 65 or older and students in high school or above. Children through junior high school enter free. You can tap a transit card at the gate. Check the official guide for group and disability rates.')
  topic('rules', 'What are the garden rules?',
    /\b(?:rules?|allowed|prohibited|bring|pets?|dogs?|alcohol|wine|beer|drones?|bikes?|bicycles?|smoking|smoke|ball games?|toys?|play ball|take home)\b/,
    'Smoking, alcohol, bicycles, drones and pets are prohibited. Assistance dogs are welcome. Please leave even fallen leaves and nuts in the garden. Ball games are generally prohibited. Only in the Kids Area may children of elementary school age or younger use certain toys.')
  topic('accessibility', 'Where are the accessible facilities?',
    /\b(?:wheel ?chairs?|accessible|accessibility|step free|toilets?|restrooms?|bathrooms?|strollers?|diapers?|baby changing|barrier free)\b/,
    'Wheelchairs are available free at the ticket offices at Shinjuku, Okido and Sendagaya gates. There are accessible toilets and baby changing tables. Some paths have gravel, so check the official access map for suitable paths and facilities.')
  topic('access', 'Which stations are closest?',
    /\b(?:stations?|train|subway|metro|public transport|where is shinjuku gyoen|how (?:do i|can i|to) get to (?:the (?:park|garden)|shinjuku gyoen)|getting there)\b/,
    'Shinjuku Gate is about ten minutes on foot from the south exit of Shinjuku Station, or five from Shinjuku Sanchome. For Okido Gate, walk about five minutes from Shinjuku Gyoenmae Station. Sendagaya Gate is about five minutes from Sendagaya Station.')
  topic('gates', 'Which gate should I use?',
    /\b(?:which gate|what gate|entrances?|main gate|where (?:do i|can i|to) enter|nearest gate|closest gate|how many gates|okido gate|sendagaya gate)\b/,
    'Use Shinjuku Gate in the west for the woods and Japanese Garden. Okido Gate in the northeast is near the Greenhouse and Tamamo Pond. Sendagaya Gate in the south is handy for Lower Pond and Maple Hill. The old main gate in the east is closed to visitors.')
  topic('walk', 'How long does a walk take?',
    /\b(?:how long.*(?:walk|visit|tour|see|explore|spend|take|do i need|should (?:i|we) allow)|how (?:many minutes|much time)|walking time|time needed|walk around|walk the garden)\b/,
    'The National Gardens Association suggests walks of 40 minutes or an hour and a half from each of the three gates. From Shinjuku Gate, the shorter walk is about 1.4 kilometers and the longer one about two. Allow extra time for the flowers and buildings.')
  topic('size', 'How big is Shinjuku Gyoen?',
    /\b(?:how (?:big|large|wide)|area of|size of|how many trees|how many hectares|perimeter|circumference)\b/,
    'The garden covers 58.3 hectares across Shinjuku and Shibuya, with a perimeter of about 3.5 kilometers. Around 10,000 trees grow here. On the map, compare the open lawns in the middle with the dense trees around the edges.')
  topic('designer', 'Who designed Shinjuku Gyoen?',
    /\b(?:designer|designed|who (?:made|created|planned|laid out)|martinet|fukuba)\b/,
    'The French designer Henri Martinet drew up the plan. In 1900, the Japanese horticulturist Hayato Fukuba asked him to take on the project during a visit to Paris. After Fukuba returned, the work took five years.')
  topic('history', 'What was here before Shinjuku Gyoen?',
    /\b(?:history|historic|origins?|edo|meiji|imperial family|naito|agricultural|originally|used to be|when (?:was|did).*(?:open|built|made|established|created|become))\b/,
    'In the Edo period this was the estate of the Naito family, the lords of Takato. It later became a research station for fruit and vegetables, then an imperial garden. The main layout dates to 1906. It opened to the public as a national garden in 1949.')
  topic('gardens', 'How do the three gardens differ?',
    /\b(?:(?:three|3|different|kinds of|types of|styles of|how many) gardens?|garden styles?|gardens differ|different styles)\b/,
    'In the east, the Formal Garden has matching rows of trees and flower beds. In the center, the Landscape Garden has great trees scattered across broad lawns. In the west, the Japanese Garden unfolds as you walk around the pond. Tamamo Pond in the northeast preserves traces of an older estate garden.')
  topic('vista', 'What is a vista?',
    /\b(?:vista|sight line|sightline|line of sight|viewing axis|long view|line through the garden)\b/,
    'A vista is a long view through a garden. Here you can look from the Formal Garden in the east across the lawn of the Landscape Garden toward Shinjuku Gate. Trace that line on the map to see how it ties the gardens together.')
  topic('kiku', 'When is the chrysanthemum show?',
    /\b(?:chrysanthemums?|mums|kiku|ozukuri|chrysanthemum exhibition)\b/,
    'The show usually runs from November first to fifteenth in the Japanese Garden. Look for hundreds of flowers trained from one plant. Compare the way those branches spread with the smaller flowers arranged to cascade down a cliff.')
  topic('roses', 'Where and when can I see roses?',
    /\b(?:roses?(?! of sharon)|rosebeds?)\b/,
    'Visit the Formal Garden in the east in spring or autumn. Its beds hold about 500 rose bushes in roughly 100 varieties. In autumn, when the colors deepen, try comparing individual flowers by scent as well as color.')
  topic('sakura', 'When do the cherry trees bloom?',
    /\b(?:cherry|cherries|sakura|hanami|cherry blossoms?|spring|somei|yoshino)\b/,
    'Around 900 cherry trees of about 70 varieties bloom in waves. Early cherries usually flower in February and early March. Somei Yoshino follows in late March and early April, then double cherries around the middle of April. Compare petals in the Cherry Tree Area or see reflections at Middle Pond.')
  topic('summer', 'What flowers can I see in summer?',
    /\b(?:summer|hydrangeas?|crape myrtle|rose of sharon|rainy season|june|july|august)\b/,
    'Look for hydrangeas in June, rose of Sharon in July and crape myrtle in August. In late summer, by Upper Pond, you may see small pipe-shaped flowers peeking out at the base of the silver grass.')
  topic('autumn', 'When do the autumn leaves change color?',
    /\b(?:autumn|fall|foliage|maples?|ginkgo|leaves (?:change|turn)|autumn colou?rs?)\b/,
    'The leaves usually change color in November and December. Look for gold along the Avenue of London Planes, then maples and a tea-colored dawn redwood at Lower Pond. For a late visit, try Maple Hill.')
  topic('winter', 'What can I see in winter?',
    /\b(?:winter|cold day|bird ?watching|waterfowl|ducks?)\b/,
    'Look for ducks on Middle Pond and Tamamo Pond. Some rest with their bills tucked into the feathers on their backs. For a glimpse of tropical greenery on a cold day, try the Greenhouse near Okido Gate.')
  topic('intro', 'What is Shinjuku Gyoen?',
    /\b(?:overview|introduction|highlights?|(?:main|top) attractions?|first visit|first time|what is there|what.*famous for|where (?:should i|to) start|tell me about (?:the garden|the park|shinjuku gyoen))\b|^(?:what is |whats )?shinjuku gyoen(?: national garden)?$/,
    'Shinjuku Gyoen began as the estate of a lord in the Edo period. From the central lawn, look east for straight rows of trees and beds of roses. To the west, paths wind around the pond in the Japanese Garden.')

  // Match each document in place by its original stop number and key.
  const byKey = new Map(faq.map(f => [f.key, f]))
  for (const doc of guide.documents) {
    const point = points[doc.loc - 1]
    if (point) {
      doc.title = doc.key === 'intro' ? point.introQuestion : point.qs[guide.keys.indexOf(doc.key) - 1]
      doc.text = point[doc.key]
    } else {
      const {title, text} = byKey.get(doc.key)
      Object.assign(doc, {title, text})
    }
  }
})()
