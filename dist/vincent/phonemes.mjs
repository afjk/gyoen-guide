// Kitten TTS 2 Nano US English. Only guide vocabulary is shipped. The phone
// alphabet and selected entries are adapted from KittenML/kitten-tts-2-nano
// (vocab.json, g2p/cmu_misaki_us.json). See NOTICE.txt for credits and licenses.
// The test in tools/check-vincent-words.mjs checks the spoken content offline.
const ids = {
  ";":1, ":":2, ",":3, ".":4, "!":5, "?":6, "—":9, "…":10, "\"":11, "(":12,
  ")":13, "“":14, "”":15, " ":16, "̃":17, "ʣ":18, "ʥ":19, "ʦ":20, "ʨ":21, "ᵝ":22,
  "ꭧ":23, "A":24, "I":25, "O":31, "Q":33, "S":35, "T":36, "W":39, "Y":41, "ᵊ":42,
  "a":43, "b":44, "c":45, "d":46, "e":47, "f":48, "h":50, "i":51, "j":52, "k":53,
  "l":54, "m":55, "n":56, "o":57, "p":58, "q":59, "r":60, "s":61, "t":62, "u":63,
  "v":64, "w":65, "x":66, "y":67, "z":68, "ɑ":69, "ɐ":70, "ɒ":71, "æ":72, "β":75,
  "ɔ":76, "ɕ":77, "ç":78, "ɖ":80, "ð":81, "ʤ":82, "ə":83, "ɚ":85, "ɛ":86, "ɜ":87,
  "ɟ":90, "ɡ":92, "ɥ":99, "ɨ":101, "ɪ":102, "ʝ":103, "ɯ":110, "ɰ":111, "ŋ":112, "ɳ":113,
  "ɲ":114, "ɴ":115, "ø":116, "ɸ":118, "θ":119, "œ":120, "ɹ":123, "ɾ":125, "ɻ":126, "ʁ":128,
  "ɽ":129, "ʂ":130, "ʃ":131, "ʈ":132, "ʧ":133, "ʊ":135, "ʋ":136, "ʌ":138, "ɣ":139, "ɤ":140,
  "χ":142, "ʎ":143, "ʒ":147, "ʔ":148, "ˈ":156, "ˌ":157, "ː":158, "ʰ":162, "ʲ":164, "↓":169,
  "→":171, "↗":172, "↘":173, "ᵻ":177, "ʕ":7, "ħ":8, "ˤ":26, "ʑ":27, "ʏ":28,
}

const words = {
  // Local names, context-specific pronunciations and weak forms.
  to:'tə', for:'fəɹ', and:'ənd', can:'kən', of:'əv',
  from:'fɹəm', was:'wəz', an:'ən', is:'ɪz', are:'əɹ',
  lead:'lˈid', use:'jˈuz', separate:'sˈɛpəɹət', gps:'ʤˌi pˌi ˈɛs', edo:'ˈɛdO',
  showa:'ʃˈOwɑ', meiji:'mˈAʤi', fuji:'fˈuʤi', yamanashi:'jˌɑmɑnˈɑʃi', tokyo:'tˈOkjO',
  shinjuku:'ʃɪnʤˈuku', gyoen:'ɡjˈOɛn', okido:'ˌOkˈidO', sendagaya:'sˌɛndɑɡˈɑjɑ', tei:'tˈA',
  rakuu:'ɹˈɑku', raku:'ɹˈɑku', rakuutei:'ɹˌɑkutˈA', sanchome:'sˌɑnʧˈOmɛ', gyoenmae:'ɡjˌOɛnmˈɑɛ',
  shibuya:'ʃibˈujɑ', kanto:'kˈɑntO', naito:'nˈItO', fukuba:'fukˈubɑ', hayato:'hɑjˈɑtO',
  taisho:'tˈIʃO', kyoto:'kjˈOtO', henri:'ɑnɹˈi', martinet:'mˌɑɹtinˈA', ichi:'ˈiʧi',
  yo:'jˈO', somei:'sˈOmA', yoshino:'jOʃˈinO', oshima:'Oʃˈimɑ', tamagawa:'tˌɑmɑɡˈɑwɑ',
  takato:'tɑkˈɑtO', kohigan:'kˌOhˈiɡɑn', sakura:'sˈɑkuɹɑ', mitsuba:'mitsˈubɑ', kurogane:'kuɹˌOɡˈɑnɛ',
  zukuri:'zukˈuɹi', tamamo:'tɑmˈɑmO', taiwan:'tIwˈɑn', gatehouse:'ɡˈAthˌWs', mon:'mˈOn',
  nihon:'nihˈOn', bashi:'bˈɑʃi', dai:'dˈI', eisho:'ˈAʃO', enchi:'ˈɛnʧi',
  fukeishiki:'fˌukAʃˈiki', gatehouses:'ɡˈAthˌWzᵻz', giboku:'ɡibˈOku', ginkgo:'ɡˈɪŋkO', glasshouse:'ɡlˈæshˌWs',
  gokyusho:'ɡOkjˈuʃO', goryotei:'ɡOɹjˈOtA', guardhouse:'ɡˈɑɹdhˌWs', haha:'hˈɑhɑ', hiroba:'hiɹˈObɑ',
  ichiyo:'ˈiʧijO', kaku:'kˈɑku', kami:'kˈɑmi', kodomo:'kOdˈOmO', minnan:'mˈɪnnɑn',
  mochi:'mˈOʧi', momiji:'mOmˈiʤi', naka:'nˈɑkɑ', namiki:'nɑmˈiki', onshitsu:'ˈOnʃitsu',
  platanus:'plˈætənəs', puratanasu:'pˌuɹɑtɑnˈɑsu', seikeishiki:'sˌAkAʃˈiki', shimo:'ʃˈimO', sweetgum:'swˈitɡˌʌm',
  teien:'tˈAɛn', tsutsuji:'tsˌutsˈuʤi', waterside:'wˈɔTəɹsˌId', yama:'jˈɑmɑ', yokan:'jˈOkɑn',
  kyu:'kjˈu', ike:'ˈikɛ', mori:'mˈOɹi', ko:'kˈO', crape:'kɹˈAp',
  hydrangeas:'hIdɹˈAnʤəz', ozukuri:'ˌOzukˈuɹi',

  // CMU subset
  a:'ə', about:'əbˈWt', above:'əbˈʌv', access:'ˈæksˌɛs', accessible:'əksˈɛsəbᵊl',
  across:'əkɹˈɔs', adjust:'əʤˈʌst', admission:'ədmˈɪʃən', adonis:'ədˈɑnəs', adults:'ədˈʌlts',
  advance:'ədvˈæns', after:'ˈæftəɹ', afternoon:'ˌæftəɹnˈun', again:'əɡˈɛn', against:'əɡˈɛnst',
  age:'ˈAʤ', aged:'ˈAʤd', agricultural:'ˌæɡɹəkˈʌlʧəɹəl', air:'ˈɛɹ', alcohol:'ˈælkəhˌɑl',
  all:'ˈɔl', allow:'əlˈW', along:'əlˈɔŋ', always:'ˈɔlwˌAz', am:'ˈæm',
  american:'əmˈɛɹəkən', among:'əmˈʌŋ', annual:'ˈænjəwəl', another:'ʌnˈʌðəɹ', answer:'ˈænsəɹ',
  apart:'əpˈɑɹt', appear:'əpˈɪɹ', appears:'əpˈɪɹz', april:'ˈApɹəl', aqueduct:'ˈækwədˌʌkt',
  arch:'ˈɑɹʧ', architectural:'ˌɑɹkətˈɛkʧəɹəl', architecture:'ˈɑɹkətˌɛkʧəɹ', area:'ˈɛɹiə', around:'əɹˈWnd',
  arranged:'əɹˈAnʤd', art:'ˈɑɹt', as:'ˈæz', ask:'ˈæsk', asked:'ˈæskt',
  asking:'ˈæskɪŋ', assistance:'əsˈɪstᵊns', association:'əsˌOsiˈAʃən', at:'ˈæt', august:'ˈɑɡᵻst',
  autumn:'ˈɔTəm', available:'əvˈAləbᵊl', avenue:'ˈævənˌu', avenues:'ˈævənˌuz', away:'əwˈA',
  azalea:'əzˈAljə', azaleas:'əzˈAljəz', baby:'bˈAbi', back:'bˈæk', backs:'bˈæks',
  bald:'bˈɔld', ball:'bˈɔl', balls:'bˈɔlz', bank:'bˈæŋk', bare:'bˈɛɹ',
  barely:'bˈɛɹli', bark:'bˈɑɹk', base:'bˈAs', baseball:'bˈAsbˈɔl', be:'bˈi',
  bears:'bˈɛɹz', became:'bɪkˈAm', become:'bəkˈʌm', beds:'bˈɛdz', before:'bəfˈɔɹ',
  began:'bəɡˈæn', begin:'bəɡˈɪn', behind:'bəhˈInd', belongs:'bəlˈɔŋz', below:'bəlˈO',
  bend:'bˈɛnd', bends:'bˈɛndz', beneath:'bənˈiθ', berries:'bˈɛɹiz', beside:'bəsˈId',
  best:'bˈɛst', better:'bˈɛTəɹ', between:'bətwˈin', beyond:'bɪˈɑnd', bicycles:'bˈIsəkᵊlz',
  big:'bˈɪɡ', bill:'bˈɪl', bills:'bˈɪlz', bird:'bˈɜɹd', birds:'bˈɜɹdz',
  bite:'bˈIt', black:'blˈæk', blend:'blˈɛnd', bloom:'blˈum', blooms:'blˈumz',
  blossom:'blˈɑsəm', blossoms:'blˈɑsəmz', blue:'blˈu', book:'bˈʊk', booking:'bˈʊkɪŋ',
  both:'bˈOθ', branch:'bɹˈænʧ', branches:'bɹˈænʧəz', break:'bɹˈAk', breaking:'bɹˈAkɪŋ',
  bred:'bɹˈɛd', breeze:'bɹˈiz', bridge:'bɹˈɪʤ', bright:'bɹˈIt', brings:'bɹˈɪŋz',
  broad:'bɹˈɔd', brushing:'bɹˈʌʃɪŋ', buds:'bˈʌdz', builders:'bˈɪldəɹz', building:'bˈɪldɪŋ',
  buildings:'bˈɪldɪŋz', built:'bˈɪlt', bush:'bˈʊʃ', bushes:'bˈʊʃəz', busy:'bˈɪzi',
  by:'bˈI', cakes:'kˈAks', calendar:'kˈæləndəɹ', california:'kˌæləfˈɔɹnjə', call:'kˈɔl',
  called:'kˈɔld', calm:'kˈɑm', came:'kˈAm', "can't":'kˈænt', cannot:'kˈænɑt',
  card:'kˈɑɹd', care:'kˈɛɹ', carefully:'kˈɛɹfᵊli', carried:'kˈɛɹid', cascade:'kæskˈAd',
  castle:'kˈæsᵊl', catch:'kˈæʧ', cedar:'sˈidəɹ', ceiling:'sˈilɪŋ', celebrate:'sˈɛləbɹˌAt',
  center:'sˈɛntəɹ', central:'sˈɛntɹəl', certain:'sˈɜɹtən', change:'ʧˈAnʤ', changed:'ʧˈAnʤd',
  changes:'ʧˈAnʤəz', changing:'ʧˈAnʤɪŋ', characters:'kˈɛɹəktəɹz', chat:'ʧˈæt', check:'ʧˈɛk',
  cherries:'ʧˈɛɹiz', cherry:'ʧˈɛɹi', child:'ʧˈIld', children:'ʧˈɪldɹən', china:'ʧˈInə',
  chinese:'ʧInˈiz', choose:'ʧˈuz', chrysanthemum:'kɹəsˈænθəməm', circle:'sˈɜɹkᵊl', city:'sˈɪTi',
  clear:'klˈɪɹ', cliff:'klˈɪf', clipped:'klˈɪpt', close:'klˈOs', closed:'klˈOzd',
  closely:'klˈOsli', closes:'klˈOzəz', closest:'klˈOsəst', closure:'klˈOʒəɹ', closures:'klˈOʒəɹz',
  clubhouse:'klˈʌbhˌWs', cold:'kˈOld', color:'kˈʌləɹ', colored:'kˈʌləɹd', colors:'kˈʌləɹz',
  columns:'kˈɑləmz', combines:'kəmbˈInz', come:'kˈʌm', comes:'kˈʌmz', coming:'kˈʌmɪŋ',
  commissioned:'kəmˈɪʃənd', common:'kˈɑmən', compare:'kəmpˈɛɹ', comparing:'kəmpˈɛɹɪŋ', completed:'kəmplˈiTᵻd',
  concrete:'kənkɹˈit', confirm:'kənfˈɜɹm', continuous:'kəntˈɪnjəwəs', cool:'kˈul', corner:'kˈɔɹnəɹ',
  cost:'kˈɑst', could:'kˈʊd', course:'kˈɔɹs', courts:'kˈɔɹts', cover:'kˈʌvəɹ',
  covers:'kˈʌvəɹz', created:'kɹiˈATᵻd', cross:'kɹˈɔs', crowds:'kɹˈWdz', crown:'kɹˈWn',
  cultural:'kˈʌlʧəɹəl', cup:'kˈʌp', cups:'kˈʌps', current:'kˈɜɹənt', curtain:'kˈɜɹtən',
  curve:'kˈɜɹv', curves:'kˈɜɹvz', cut:'kˈʌt', cutting:'kˈʌTɪŋ', cypress:'sˈIpɹəs',
  daily:'dˈAli', darker:'dˈɑɹkəɹ', data:'dˈATə', dates:'dˈAts', dawn:'dˈɔn',
  day:'dˈA', days:'dˈAz', december:'dəsˈɛmbəɹ', decorative:'dˈɛkɹəTɪv', dee:'dˈi',
  deep:'dˈip', deepen:'dˈipən', dense:'dˈɛns', depends:'dəpˈɛndz', depth:'dˈɛpθ',
  describe:'dəskɹˈIb', design:'dəzˈIn', designated:'dˈɛzɪɡnˌATᵻd', designed:'dəzˈInd', designer:'dəzˈInəɹ',
  designers:'dəzˈInəɹz', details:'dətˈAlz', diagonal:'dIˈæɡənəl', did:'dˈɪd', dies:'dˈIz',
  differ:'dˈɪfəɹ', different:'dˈɪfəɹənt', disability:'dˌɪsəbˈɪləTi', disappear:'dˌɪsəpˈɪɹ', discover:'dəskˈʌvəɹ',
  displays:'dəsplˈAz', distance:'dˈɪstᵊns', distant:'dˈɪstᵊnt', do:'dˈu', does:'dˈʌz',
  dogs:'dˈɔɡz', domain:'dOmˈAn', "don't":'dˈOnt', double:'dˈʌbᵊl', down:'dˈWn',
  draw:'dɹˈɔ', draws:'dɹˈɔz', drew:'dɹˈu', drones:'dɹˈOnz', drops:'dɹˈɑps',
  dry:'dɹˈI', duck:'dˈʌk', ducks:'dˈʌks', during:'dˈʊɹɪŋ', each:'ˈiʧ',
  early:'ˈɜɹli', earth:'ˈɜɹθ', east:'ˈist', eastern:'ˈistəɹn', easy:'ˈizi',
  eaves:'ˈivz', edge:'ˈɛʤ', edges:'ˈɛʤəz', eight:'ˈAt', eighteen:'Atˈin',
  eighty:'ˈATi', either:'ˈiðəɹ', elementary:'ˌɛləmˈɛntɹi', elevation:'ˌɛləvˈAʃən', elevations:'ˌɛləvˈAʃənz',
  eleven:'əlˈɛvən', eleventh:'əlˈɛvənθ', elm:'ˈɛlm', else:'ˈɛls', emperor:'ˈɛmpəɹəɹ',
  en:'ˈɛn', end:'ˈɛnd', ends:'ˈɛndz', english:'ˈɪŋɡlɪʃ', enjoy:'ˌɛnʤˈY',
  enormous:'ɪnˈɔɹməs', enter:'ˈɛntəɹ', entrance:'ˈɛntɹəns', entry:'ˈɛntɹi', equipment:'əkwˈɪpmənt',
  era:'ˈɛɹə', especially:'əspˈɛʃli', estate:'əstˈAt', even:'ˈivən', event:'əvˈɛnt',
  every:'ˈɛvəɹi', exactly:'ɪɡzˈæktli', except:'ɪksˈɛpt', exit:'ˈɛɡzət', explore:'ɪksplˈɔɹ',
  extends:'ɪkstˈɛndz', extinct:'ɪkstˈɪŋkt', extra:'ˈɛkstɹə', eye:'ˈI', eyes:'ˈIz',
  facilities:'fəsˈɪləTiz', facing:'fˈAsɪŋ', facts:'fˈækts', fade:'fˈAd', fall:'fˈɔl',
  fallen:'fˈɑlən', family:'fˈæməli', far:'fˈɑɹ', farther:'fˈɑɹðəɹ', feast:'fˈist',
  feathers:'fˈɛðəɹz', feathery:'fˈɛðəɹi', feature:'fˈiʧəɹ', february:'fˈɛbjəwˌɛɹi', fed:'fˈɛd',
  feel:'fˈil', few:'fjˈu', fifteen:'fəftˈin', fifteenth:'fəftˈinθ', fifth:'fˈɪpθ',
  fifty:'fˈɪfti', finally:'fˈInəli', find:'fˈInd', fine:'fˈIn', first:'fˈɜɹst',
  fish:'fˈɪʃ', five:'fˈIv', floating:'flˈOTɪŋ', flower:'flˈWəɹ', flowering:'flˈWəɹɪŋ',
  flowers:'flˈWəɹz', follow:'fˈɑlO', followed:'fˈɑlOd', follows:'fˈɑlOz', food:'fˈud',
  foot:'fˈʊt', forerunner:'fˈɔɹˌʌnəɹ', forest:'fˈɔɹəst', forks:'fˈɔɹks', form:'fˈɔɹm',
  formal:'fˈɔɹmᵊl', former:'fˈɔɹməɹ', forming:'fˈɔɹmɪŋ', forty:'fˈɔɹTi', fossil:'fˈɑsᵊl',
  fossils:'fˈɑsəlz', found:'fˈWnd', four:'fˈɔɹ', fourteen:'fˈɔɹtˈin', fourteenth:'fˈɔɹtˈinθ',
  fourth:'fˈɔɹθ', frame:'fɹˈAm', framed:'fɹˈAmd', frames:'fɹˈAmz', free:'fɹˈi',
  french:'fɹˈɛnʧ', fresh:'fɹˈɛʃ', front:'fɹˈʌnt', fruit:'fɹˈut', full:'fˈʊl',
  future:'fjˈuʧəɹ', game:'ɡˈAm', games:'ɡˈAmz', gap:'ɡˈæp', gaps:'ɡˈæps',
  garden:'ɡˈɑɹdᵊn', "garden's":'ɡˈɑɹdᵊnz', gardeners:'ɡˈɑɹdᵊnəɹz', gardens:'ɡˈɑɹdᵊnz', gate:'ɡˈAt',
  gatekeeper:'ɡˈAtkˌipəɹ', gatekeepers:'ɡˈAtkˌipəɹz', gates:'ɡˈAts', gave:'ɡˈAv', generally:'ʤˈɛnəɹəli',
  generations:'ʤˌɛnəɹˈAʃənz', get:'ɡˈɛt', giant:'ʤˈIənt', gift:'ɡˈɪft', give:'ɡˈɪv',
  gives:'ɡˈɪvz', glass:'ɡlˈæs', glimpse:'ɡlˈɪmps', glowing:'ɡlˈOɪŋ', go:'ɡˈO',
  going:'ɡˈOɪŋ', gold:'ɡˈOld', golf:'ɡˈɑlf', good:'ɡˈʊd', goodbye:'ɡˌʊdbˈI',
  grass:'ɡɹˈæs', gravel:'ɡɹˈævᵊl', great:'ɡɹˈAt', green:'ɡɹˈin', greenery:'ɡɹˈinəɹi',
  greenhouse:'ɡɹˈinhˌWs', greenhouses:'ɡɹˈinhˌWsᵻz', grew:'ɡɹˈu', grooves:'ɡɹˈuvz', ground:'ɡɹˈWnd',
  group:'ɡɹˈup', grove:'ɡɹˈOv', grow:'ɡɹˈO', grown:'ɡɹˈOn', grows:'ɡɹˈOz',
  guess:'ɡˈɛs', guests:'ɡˈɛsts', guide:'ɡˈId', habitats:'hˈæbətˌæts', had:'hˈæd',
  half:'hˈæf', hand:'hˈænd', handy:'hˈændi', hang:'hˈæŋ', happens:'hˈæpənz',
  hard:'hˈɑɹd', harder:'hˈɑɹdəɹ', has:'hˈæz', have:'hˈæv', head:'hˈɛd',
  heads:'hˈɛdz', hear:'hˈɪɹ', heart:'hˈɑɹt', heated:'hˈiTᵻd', hectares:'hˈɛktˌɑɹz',
  height:'hˈIt', hello:'həlˈO', helps:'hˈɛlps', here:'hˈɪɹ', hidden:'hˈɪdᵊn',
  hides:'hˈIdz', hiding:'hˈIdɪŋ', high:'hˈI', higher:'hˈIəɹ', highest:'hˈIəst',
  hill:'hˈɪl', hills:'hˈɪlz', him:'hˈɪm', hold:'hˈOld', holds:'hˈOldz',
  hole:'hˈOl', holiday:'hˈɑlədˌA', holidays:'hˈɑlədˌAz', holly:'hˈɑli', home:'hˈOm',
  hopping:'hˈɑpɪŋ', horticulturist:'hˌɔɹTɪkˈʌlʧəɹɪst', hosts:'hˈOsts', hour:'ˈWəɹ', hours:'ˈWəɹz',
  house:'hˈWs', how:'hˈW', hundred:'hˈʌndɹəd', hundreds:'hˈʌndɹədz', hunted:'hˈʌntᵻd',
  hunts:'hˈʌnts', i:'ˈI', "i'll":'ˈIl', if:'ˈɪf', image:'ˈɪməʤ',
  imaginary:'ˌɪmˈæʤənˌɛɹi', imagine:'ˌɪmˈæʤᵊn', imitation:'ˌɪmətˈAʃən', imperial:'ˌɪmpˈɪɹiəl', important:'ˌɪmpˈɔɹtᵊnt',
  imported:'ˌɪmpˈɔɹTᵻd', improves:'ˌɪmpɹˈuvz', in:'ɪn', individual:'ˌɪndəvˈɪʤəwəl', insect:'ˈɪnsˌɛkt',
  insects:'ˈɪnsˌɛkts', inside:'ˌɪnsˈId', into:'ˈɪntu', island:'ˈIlənd', it:'ˈɪt',
  "it's":'ˈɪts', its:'ˈɪts', itself:'ˌɪtsˈɛlf', january:'ʤˈænjuˌɛɹi', japan:'ʤəpˈæn',
  japanese:'ʤˌæpənˈiz', july:'ʤˌulˈI', jump:'ʤˈʌmp', june:'ʤˈun', junior:'ʤˈunjəɹ',
  just:'ʤˈʌst', jutting:'ʤˈʌTɪŋ', keep:'kˈip', kept:'kˈɛpt', kids:'kˈɪdz',
  kilometers:'kəlˈɑmˌʌTəɹz', kind:'kˈInd', kinds:'kˈIndz', knew:'nˈu', knobby:'nˈɑbi',
  laid:'lˈAd', landmark:'lˈændmˌɑɹk', landscape:'lˈændskˌAp', large:'lˈɑɹʤ', largest:'lˈɑɹʤɪst',
  last:'lˈæst', lasts:'lˈæsts', late:'lˈAt', later:'lˈATəɹ', latest:'lˈATᵻst',
  lawn:'lˈɔn', lawns:'lˈɔnz', layer:'lˈAəɹ', layers:'lˈAəɹz', layout:'lˈAˌWt',
  leads:'lˈidz', leaf:'lˈif', leaping:'lˈipɪŋ', leave:'lˈiv', leaves:'lˈivz',
  leaving:'lˈivɪŋ', left:'lˈɛft', let:'lˈɛt', level:'lˈɛvᵊl', lies:'lˈIz',
  light:'lˈIt', like:'lˈIk', lily:'lˈɪli', line:'lˈIn', lines:'lˈInz',
  link:'lˈɪŋk', little:'lˈɪTᵊl', living:'lˈɪvɪŋ', loaded:'lˈOdᵻd', lobes:'lˈObz',
  locate:'lˈOkˌAt', location:'lOkˈAʃən', london:'lˈʌndᵊn', long:'lˈɔŋ', longer:'lˈɔŋɡəɹ',
  look:'lˈʊk', looked:'lˈʊkt', looking:'lˈʊkɪŋ', looks:'lˈʊks', loop:'lˈup',
  lord:'lˈɔɹd', lords:'lˈɔɹdz', low:'lˈO', lower:'lˈOəɹ', lunch:'lˈʌnʧ',
  made:'mˈAd', main:'mˈAn', make:'mˈAk', makes:'mˈAks', mandarin:'mˈændəɹən',
  many:'mˈɛni', map:'mˈæp', maple:'mˈApᵊl', maples:'mˈApəlz', march:'mˈɑɹʧ',
  mark:'mˈɑɹk', marker:'mˈɑɹkəɹ', marks:'mˈɑɹks', marriage:'mˈɛɹɪʤ', matching:'mˈæʧɪŋ',
  may:'mˈA', me:'mˈi', mean:'mˈin', means:'mˈinz', meet:'mˈit',
  meters:'mˈiTəɹz', middle:'mˈɪdᵊl', minute:'mˈɪnət', minutes:'mˈɪnəts', mirror:'mˈɪɹəɹ',
  mold:'mˈOld', molds:'mˈOldz', moment:'mˈOmənt', monday:'mˈʌndi', mondays:'mˈʌndiz',
  more:'mˈɔɹ', morning:'mˈɔɹnɪŋ', most:'mˈOst', mother:'mˈʌðəɹ', mount:'mˈWnt',
  mountain:'mˈWntən', move:'mˈuv', much:'mˈʌʧ', myrtle:'mˈɜɹTᵊl', name:'nˈAm',
  named:'nˈAmd', narrow:'nˈɛɹO', national:'nˈæʃᵊnəl', natural:'nˈæʧəɹəl', near:'nˈɪɹ',
  nearby:'nˈɪɹbˈI', nearest:'nˈɪɹəst', need:'nˈid', needed:'nˈidᵻd', neighbor:'nˈAbəɹ',
  new:'nˈu', next:'nˈɛkst', nine:'nˈIn', nineteen:'nˈIntˈin', ninety:'nˈInti',
  ninth:'nˈInθ', no:'nˈO', northeast:'nˌɔɹθˈist', northern:'nˈɔɹðəɹn', notice:'nˈOTəs',
  notices:'nˈOTəsᵻz', november:'nOvˈɛmbəɹ', now:'nˈW', number:'nˈʌmbəɹ', nutrients:'nˈutɹiənts',
  nuts:'nˈʌts', october:'ɑktˈObəɹ', off:'ˈɔf', office:'ˈɔfəs', offices:'ˈɔfəsᵻz',
  official:'əfˈɪʃᵊl', oh:'ˈO', old:'ˈOld', older:'ˈOldəɹ', on:'ˈɑn',
  once:'wˈʌns', one:'wˈʌn', ones:'wˈʌnz', only:'ˈOnli', open:'ˈOpən',
  opened:'ˈOpənd', opening:'ˈOpənɪŋ', opens:'ˈOpənz', opposite:'ˈɑpəzət', or:'ˈɔɹ',
  orchid:'ˈɔɹkəd', orchids:'ˈɔɹkədz', ordinary:'ˈɔɹdᵊnˌɛɹi', original:'əɹˈɪʤənəl', other:'ˈʌðəɹ',
  others:'ˈʌðəɹz', out:'ˈWt', outer:'ˈWTəɹ', outline:'ˈWtlˌIn', outside:'ˈWtsˈId',
  outward:'ˈWtwəɹd', over:'ˈOvəɹ', overhanging:'ˈOvəɹhˌæŋɪŋ', overhead:'ˈOvəɹhˈɛd', overlap:'ˈOvəɹlˌæp',
  overlapping:'ˈOvəɹlˌæpɪŋ', overseas:'ˈOvəɹsˈiz', own:'ˈOn', pace:'pˈAs', pads:'pˈædz',
  pale:'pˈAl', paris:'pˈɛɹəs', part:'pˈɑɹt', parts:'pˈɑɹts', party:'pˈɑɹTi',
  pass:'pˈæs', passes:'pˈæsᵻz', past:'pˈæst', patches:'pˈæʧəz', path:'pˈæθ',
  paths:'pˈæðz', pattern:'pˈæTəɹn', pavilion:'pəvˈɪljən', peak:'pˈik', peeking:'pˈikɪŋ',
  people:'pˈipᵊl', perimeter:'pəɹˈɪməTəɹ', period:'pˈɪɹiəd', petals:'pˈɛTᵊlz', pets:'pˈɛts',
  pick:'pˈɪk', picture:'pˈɪkʧəɹ', pieces:'pˈisᵻz', piled:'pˈIld', pin:'pˈɪn',
  pink:'pˈɪŋk', pinpoint:'pˈɪnpˌYnt', pins:'pˈɪnz', pipe:'pˈIp', pistil:'pˈɪstᵊl',
  place:'plˈAs', places:'plˈAsᵻz', plan:'plˈæn', plane:'plˈAn', planes:'plˈAnz',
  planned:'plˈænd', plant:'plˈænt', planted:'plˈæntᵻd', plants:'plˈænts', play:'plˈA',
  please:'plˈiz', plum:'plˈʌm', plums:'plˈʌmz', point:'pˈYnt', pointed:'pˈYntᵻd',
  pointing:'pˈYntɪŋ', pond:'pˈɑnd', ponds:'pˈɑndz', post:'pˈOst', praise:'pɹˈAz',
  presented:'pɹizˈɛntᵻd', preserves:'pɹəzˈɜɹvz', prince:'pɹˈɪns', private:'pɹˈIvət', produces:'pɹədˈusᵻz',
  profile:'pɹˈOfˌIl', prohibited:'pɹəhˈɪbəTᵻd', project:'pɹˈɑʤɛkt', property:'pɹˈɑpəɹTi', prune:'pɹˈun',
  pruning:'pɹˈunɪŋ', public:'pˈʌblɪk', questions:'kwˈɛsʧənz', quiet:'kwˈIət', quite:'kwˈIt',
  ragged:'ɹˈæɡɪd', raids:'ɹˈAdz', railing:'ɹˈAlɪŋ', railings:'ɹˈAlɪŋz', raised:'ɹˈAzd',
  raising:'ɹˈAzɪŋ', rake:'ɹˈAk', rare:'ɹˈɛɹ', rates:'ɹˈAts', reach:'ɹˈiʧ',
  real:'ɹˈil', reason:'ɹˈizᵊn', recalls:'ɹˈikˌɔlz', recognize:'ɹˈɛkəɡnˌIz', red:'ɹˈɛd',
  redwood:'ɹˈɛdwˌʊd', redwoods:'ɹˈɛdwˌʊdz', reflected:'ɹəflˈɛktᵻd', reflection:'ɹəflˈɛkʃən', reflections:'ɹəflˈɛkʃənz',
  reflects:'ɹəflˈɛkts', region:'ɹˈiʤᵊn', repeat:'ɹəpˈit', require:'ɹˌikwˈIəɹ', research:'ɹisˈɜɹʧ',
  residents:'ɹˈɛzədᵊnts', rest:'ɹˈɛst', returned:'ɹətˈɜɹnd', reveal:'ɹəvˈil', reverse:'ɹəvˈɜɹs',
  rice:'ɹˈIs', right:'ɹˈIt', rim:'ɹˈɪm', ring:'ɹˈɪŋ', ripples:'ɹˈɪpəlz',
  rise:'ɹˈIz', rising:'ɹˈIzɪŋ', risk:'ɹˈɪsk', roof:'ɹˈuf', roots:'ɹˈuts',
  ropes:'ɹˈOps', rose:'ɹˈOz', roses:'ɹˈOzəz', rough:'ɹˈʌf', roughly:'ɹˈʌfli',
  round:'ɹˈWnd', rounded:'ɹˈWndᵻd', route:'ɹˈut', row:'ɹˈO', rows:'ɹˈOz',
  rubber:'ɹˈʌbəɹ', ruled:'ɹˈuld', rules:'ɹˈulz', run:'ɹˈʌn', runs:'ɹˈʌnz',
  rustle:'ɹˈʌsᵊl', safe:'sˈAf', said:'sˈɛd', salted:'sˈɔltᵻd', same:'sˈAm',
  say:'sˈA', scarce:'skˈɛɹs', scattered:'skˈæTəɹd', scene:'sˈin', scent:'sˈɛnt',
  school:'skˈul', sculptures:'skˈʌlpʧəɹz', sea:'sˈi', season:'sˈizᵊn', second:'sˈɛkənd',
  see:'sˈi', seedlings:'sˈidlɪŋz', seeds:'sˈidz', seem:'sˈim', select:'səlˈɛkt',
  sent:'sˈɛnt', served:'sˈɜɹvd', set:'sˈɛt', seven:'sˈɛvən', seventeen:'sˈɛvəntˈin',
  seventy:'sˈɛvənti', several:'sˈɛvɹəl', shade:'ʃˈAd', shaded:'ʃˈAdᵻd', shades:'ʃˈAdz',
  shadow:'ʃˈædˌO', shadows:'ʃˈædˌOz', shape:'ʃˈAp', shaped:'ʃˈApt', shapes:'ʃˈAps',
  shaping:'ʃˈApɪŋ', sharon:'ʃˈɛɹən', shelter:'ʃˈɛltəɹ', shimmer:'ʃˈɪməɹ', shining:'ʃˈInɪŋ',
  shoots:'ʃˈuts', shore:'ʃˈɔɹ', shoreline:'ʃˈɔɹlˌIn', short:'ʃˈɔɹt', shorter:'ʃˈɔɹTəɹ',
  should:'ʃˈʊd', show:'ʃˈO', showing:'ʃˈOɪŋ', shows:'ʃˈOz', shy:'ʃˈI',
  side:'sˈId', sides:'sˈIdz', sideways:'sˈIdwˌAz', sight:'sˈIt', signal:'sˈɪɡnəl',
  signs:'sˈInz', silhouettes:'sˌɪləwˈɛts', silver:'sˈɪlvəɹ', single:'sˈɪŋɡᵊl', site:'sˈIt',
  six:'sˈɪks', sixteen:'səkstˈin', sixty:'sˈɪksti', size:'sˈIz', sky:'skˈI',
  slender:'slˈɛndəɹ', slope:'slˈOp', slots:'slˈɑts', small:'smˈɔl', smaller:'smˈɔləɹ',
  smoking:'smˈOkɪŋ', so:'sˈO', soccer:'sˈɑkəɹ', soft:'sˈɑft', some:'sˈʌm',
  someone:'sˈʌmwˌʌn', something:'sˈʌmθɪŋ', sometimes:'səmtˈImz', somewhere:'sˈʌmwˌɛɹ', soon:'sˈun',
  sorry:'sˈɑɹi', sorts:'sˈɔɹts', sound:'sˈWnd', sounds:'sˈWndz', south:'sˈWθ',
  southeast:'sˌWθˈist', special:'spˈɛʃᵊl', species:'spˈiʃiz', spikes:'spˈIks', sports:'spˈɔɹts',
  spot:'spˈɑt', spread:'spɹˈɛd', spreads:'spɹˈɛdz', spring:'spɹˈɪŋ', stand:'stˈænd',
  standing:'stˈændɪŋ', stands:'stˈændz', start:'stˈɑɹt', starts:'stˈɑɹts', station:'stˈAʃən',
  stations:'stˈAʃənz', status:'stˈæTəs', stay:'stˈA', stems:'stˈɛmz', step:'stˈɛp',
  stick:'stˈɪk', still:'stˈɪl', stood:'stˈʊd', stop:'stˈɑp', stops:'stˈɑps',
  straight:'stɹˈAt', stream:'stɹˈim', stretches:'stɹˈɛʧəz', stroll:'stɹˈOl', strong:'stɹˈɔŋ',
  students:'stˈudᵊnts', style:'stˈIl', styles:'stˈIlz', such:'sˈʌʧ', suggests:'səɡʤˈɛsts',
  suitable:'sˈuTəbᵊl', summer:'sˈʌməɹ', sun:'sˈʌn', sunlight:'sˈʌnlˌIt', sunny:'sˈʌni',
  surface:'sˈɜɹfəs', surplus:'sˈɜɹpləs', surprising:'səɹpɹˈIzɪŋ', surround:'səɹˈWnd', survive:'səɹvˈIv',
  survived:'səɹvˈIvd', sway:'swˈA', sweet:'swˈit', swims:'swˈɪmz', symbol:'sˈɪmbᵊl',
  symmetrical:'səmˈɛtɹəkᵊl', tables:'tˈAbᵊlz', take:'tˈAk', takes:'tˈAks', tall:'tˈɔl',
  tangle:'tˈæŋɡᵊl', tap:'tˈæp', tapers:'tˈApəɹz', tea:'tˈi', tell:'tˈɛl',
  ten:'tˈɛn', tennis:'tˈɛnəs', texture:'tˈɛksʧəɹ', than:'ðˈæn', thank:'θˈæŋk',
  that:'ðˈæt', "that's":'ðˈæts', the:'ðə', their:'ðˈɛɹ', them:'ðˈɛm',
  then:'ðˈɛn', there:'ðˈɛɹ', "there's":'ðˈɛɹz', these:'ðˈiz', they:'ðˈA',
  thick:'θˈɪk', thicker:'θˈɪkəɹ', thickness:'θˈɪknəs', thinnest:'θˈɪnɪst', third:'θˈɜɹd',
  thirteen:'θˈɜɹtˈin', thirty:'θˈɜɹdˌi', this:'ðˈɪs', those:'ðˈOz', thought:'θˈɔt',
  thousand:'θˈWzᵊnd', threatened:'θɹˈɛtnd', three:'θɹˈi', through:'θɹˈu', ticket:'tˈɪkət',
  ties:'tˈIz', tiles:'tˈIlz', tilt:'tˈɪlt', time:'tˈIm', times:'tˈImz',
  tiny:'tˈIni', tip:'tˈɪp', tips:'tˈɪps', tobacco:'təbˈækˌO', today:'tᵻdˈA',
  "today's":'tᵻdˈAz', toddlers:'tˈɑdləɹz', together:'təɡˈɛðəɹ', toilets:'tˈYləts', too:'tˈu',
  took:'tˈʊk', top:'tˈɑp', topiary:'tˈOpiˌɛɹi', topic:'tˈɑpɪk', tops:'tˈɑps',
  toward:'təwˈɔɹd', towers:'tˈWəɹz', toys:'tˈYz', trace:'tɹˈAs', traces:'tɹˈAsᵻz',
  trained:'tɹˈAnd', transit:'tɹˈænzət', tray:'tɹˈA', tree:'tɹˈi', trees:'tɹˈiz',
  tremble:'tɹˈɛmbᵊl', triangle:'tɹˈIˌæŋɡᵊl', trim:'tɹˈɪm', trimmer:'tɹˈɪməɹ', tropical:'tɹˈɑpəkᵊl',
  trunk:'tɹˈʌŋk', trunks:'tɹˈʌŋks', try:'tɹˈI', tucked:'tˈʌkt', tulip:'tˈuləp',
  tulips:'tˈuləps', turn:'tˈɜɹn', turned:'tˈɜɹnd', turns:'tˈɜɹnz', twelve:'twˈɛlv',
  twenty:'twˈɛnti', twice:'twˈIs', twig:'twˈɪɡ', twigs:'twˈɪɡz', twin:'twˈɪn',
  twisting:'twˈɪstɪŋ', two:'tˈu', under:'ˈʌndəɹ', unfolds:'ʌnfˈOldz', university:'jˌunəvˈɜɹsəTi',
  until:'ʌntˈɪl', unusual:'ʌnjˈuʒˌuəl', up:'ˈʌp', upon:'əpˈɑn', upper:'ˈʌpəɹ',
  upward:'ˈʌpwəɹd', us:'ˈʌs', used:'jˈuzd', using:'jˈuzɪŋ', usually:'jˈuʒəwəli',
  valleys:'vˈæliz', valuable:'vˈæljəbᵊl', vanished:'vˈænɪʃt', varieties:'vəɹˈIəTiz', vegetables:'vˈɛʤtəbᵊlz',
  verified:'vˈɛɹəfˌId', very:'vˈɛɹi', via:'vˈIə', view:'vjˈu', viewing:'vjˈuɪŋ',
  visit:'vˈɪzət', visitors:'vˈɪzəTəɹz', visits:'vˈɪzəts', vista:'vˈɪstə', wait:'wˈAt',
  walk:'wˈɔk', walking:'wˈɔkɪŋ', walks:'wˈɔks', wall:'wˈɔl', wanted:'wˈɔntᵻd',
  war:'wˈɔɹ', watch:'wˈɑʧ', water:'wˈɔTəɹ', waters:'wˈɔTəɹz', wave:'wˈAv',
  waves:'wˈAvz', way:'wˈA', weekday:'wˈikdˌA', weekends:'wˈikˌɛndz', weeping:'wˈipɪŋ',
  welcome:'wˈɛlkəm', well:'wˈɛl', were:'wˈɜɹ', west:'wˈɛst', western:'wˈɛstəɹn',
  what:'wˈʌt', "what's":'wˈʌts', wheelchairs:'wˈilʧˌɛɹz', when:'wˈɛn', where:'wˈɛɹ',
  which:'wˈɪʧ', while:'wˈIl', white:'wˈIt', who:'hˈu', whole:'hˈOl',
  why:'wˈI', wide:'wˈId', wild:'wˈIld', wildflowers:'wˈIldflˌWəɹz', wind:'wˈInd',
  window:'wˈɪndO', windows:'wˈɪndOz', winter:'wˈɪntəɹ', with:'wˈɪð', without:'wɪθˈWt',
  wood:'wˈʊd', wooden:'wˈʊdᵊn', woods:'wˈʊdz', words:'wˈɜɹdz', work:'wˈɜɹk',
  worked:'wˈɜɹkt', would:'wˈʊd', wrap:'ɹˈæp', year:'jˈɪɹ', "year's":'jˈɪɹz',
  years:'jˈɪɹz', yellow:'jˈɛlO', yen:'jˈɛn', yet:'jˈɛt', you:'jˈu',
  "you're":'jˈʊɹ', young:'jˈʌŋ', younger:'jˈʌŋɡəɹ', your:'jˈɔɹ', zero:'zˈɪɹO',
}

const small = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ')
const tens = '  twenty thirty forty fifty sixty seventy eighty ninety'.split(' ')
function cardinal(n) {
  if (n < 20) return small[n]
  if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? ' ' + small[n % 10] : '')
  const unit = n < 1000 ? 100 : 1000
  return cardinal(Math.floor(n / unit)) + (unit === 100 ? ' hundred' : ' thousand') +
    (n % unit ? ' ' + cardinal(n % unit) : '')
}
function number(value) {
  const [whole, fraction] = value.replaceAll(',', '').split('.')
  if (whole.length > 6) throw new Error('Unsupported guide number')
  if (fraction) return cardinal(+whole) + ' point ' + [...fraction].map(v => small[+v]).join(' ')
  // Read four-digit years naturally, but keep comma-separated counts intact.
  if (/^1[5-9]\d{2}$/.test(value)) {
    const year = +whole % 100
    return cardinal(Math.floor(+whole / 100)) +
      (!year ? ' hundred' : (year < 10 ? ' oh ' : ' ') + cardinal(year))
  }
  return cardinal(+whole)
}

function lookup(word) {
  if (Object.hasOwn(words, word)) return words[word]
  if (word.endsWith("'s")) {
    const stem = word.slice(0, -2)
    if (Object.hasOwn(words, stem)) {
      const p = words[stem]
      return p + (/[szʃʒʤʧ]$/.test(p) ? 'ᵻz' : /[ptkfθ]$/.test(p) ? 's' : 'z')
    }
  }
  // Avoid guessing new names or echoing any visitor text into an error log.
  throw new Error('Missing guide pronunciation')
}

const limit = 180 // including all three pads, well below the 510 style rows
function encode(phones) {
  return {tokens:[0, ...Array.from(phones, p => {
    if (!Object.hasOwn(ids, p)) throw new Error('Invalid guide phone')
    return ids[p]
  }), 10, 0]}
}

export function tokenize(text) {
  const normalized = text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replaceAll('’', "'").replace(/[“”"]/g, '').replace(/[-‐‑–()]/g, ' ').replace(/&/g, ' and ')
    .replace(/\bmt\.\s+/g, 'mount ').replace(/\bkm\b/g, 'kilometers')
    .replace(/\b([0-9]+)\s*m\b/g, '$1 meters').replace(/\b3d\b/g, 'three dee')
    .replace(/\b([12]\d{2}0)s\b/g, (_, n) => number(n).replace(/y$/, 'ie') + 's')
    .replace(/\d+(?:,\d{3})*(?:\.\d+)?/g, number).replace(/(?<![a-z])'|'(?![a-z])/g, '').replace(/\s+/g, ' ').trim()
  if (!normalized) return []
  if (/[^a-z' .!?,:;—…]/.test(normalized)) throw new Error('Unsupported guide text')
  const chunks = []
  for (const sentence of normalized.split(/(?<=[.?!]) /)) {
    const phones = sentence.replace(/[a-z]+(?:'[a-z]+)?/g, lookup)
    let line = /[.!?,:;…]$/.test(phones) ? phones : phones + '.'
    while (line.length + 3 > limit) {
      // For long passages, split after a clause where possible, never inside a word.
      const prefix = line.slice(0, limit - 3)
      const clause = Math.max(prefix.lastIndexOf(', '), prefix.lastIndexOf('; ')) + 1
      const cut = clause >= limit / 3 ? clause : prefix.lastIndexOf(' ')
      if (cut < 1) throw new Error('Guide word too long')
      chunks.push(encode(line.slice(0, cut)))
      line = line.slice(cut + 1)
    }
    chunks.push(encode(line))
  }
  return chunks
}
