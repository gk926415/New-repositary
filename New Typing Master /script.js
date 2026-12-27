const fonts = {
  en: [
    { name: "Arial (Default)", css: "Arial, sans-serif" },
    { name: "Times New Roman", css: "'Times New Roman', Times, serif" },
    { name: "Courier New (Mono)", css: "'Courier New', Courier, monospace" },
    { name: "Calibri", css: "Calibri, 'Gill Sans', sans-serif" },
    { name: "Georgia", css: "Georgia, serif" },
    { name: "Verdana", css: "Verdana, Geneva, sans-serif" },
    { name: "Tahoma", css: "Tahoma, Geneva, sans-serif" },
    { name: "Poppins", css: "'Poppins', sans-serif" },
    { name: "Roboto Mono", css: "'Roboto Mono', monospace" },
    { name: "Fira Code", css: "'Fira Code', monospace" }
  ],
  hi: [
    { name: "Noto Sans Devanagari", css: "'Noto Sans Devanagari', sans-serif" },
    { name: "Mangal (Exam Standard)", css: "Mangal, 'Noto Sans Devanagari', sans-serif" },
    { name: "Kokila", css: "Kokila, serif" },
    { name: "Aparajita", css: "Aparajita, serif" },
    { name: "Utsaah", css: "Utsaah, sans-serif" },
    { name: "Hind", css: "'Hind', sans-serif" },
    { name: "Mukta", css: "'Mukta', sans-serif" },
    { name: "Tiro Devanagari Hindi", css: "'Tiro Devanagari Hindi', serif" },
    { name: "Baloo 2", css: "'Baloo 2', sans-serif" },
    { name: "Kalam (Handwriting)", css: "'Kalam', cursive" }
  ]
};
const mahatmaGandhiFullParagraph = [
  "Mohandas Karamchand Gandhi, universally revered as Mahatma Gandhi and fondly remembered as Bapu, was not merely a political leader; he was the moral compass and spiritual architect of India's freedom struggle.\n",
  "Born on October 2, 1869, in Porbandar, Gujarat, Gandhi transformed India's independence movement from an elite political forum into a mass uprising of millions.\n",
  "His unwavering commitment to truth (Satya) and non-violence (Ahimsa) reshaped the course of modern history and proved that moral courage could dismantle the mightiest empire in the world.",
  "Widely recognized across the globe by his simple homespun khadi attire, round spectacles, and wooden walking stick, Gandhi became an enduring symbol of peace, self-reliance, and human dignity.\n",
  "From leading unarmed peasants against colonial oppression to championing social harmony and rural self-sufficiency, he bridged the gap between political liberation and spiritual awakening.\n",
  "His life and philosophy continue to inspire civil rights movements and global leaders far beyond the borders of India.\n",
  "Gandhi's journey from a shy young student to a revolutionary mass leader was shaped profoundly by his education and early experiences abroad.",
  "Raised in a devout household in Gujarat by his father, Karamchand Gandhi, and his deeply religious mother, Putlibai, young Mohandas imbibed values of truthfulness, tolerance, and self-discipline early in life.",
  "After completing his schooling, he traveled to London in 1888 to study law at the Inner Temple, qualifying as a barrister in 1891 before returning to India.\n",
  "In 1893, Gandhi accepted a legal assignment in South Africa, where he encountered severe racial discrimination against Indian immigrants.",
  "The defining moment occurred at Pietermaritzburg railway station, where he was thrown off a first-class train compartment despite holding a valid ticket.",
  "This humiliation awakened his resolve to fight injustice.",
  "During his 21 years in South Africa, Gandhi founded the Natal Indian Congress and developed Satyagraha, a revolutionary method of non-violent resistance rooted in truth and soul-force.",
  "Through peaceful protests, marches, and voluntary imprisonment, he successfully compelled the South African government to repeal several discriminatory laws, returning to India in January 1915 as a seasoned leader.",
  "Gandhi's political actions were inseparable from his deeply held ethical and philosophical principles, which formed the bedrock of Gandhian thought.\n",
  "For Gandhi, Truth was the ultimate reality, and Ahimsa was the only pure means to achieve it.",
  "He defined non-violence not as passive cowardice, but as the supreme courage to confront tyranny without hatred or retaliation.",
  "To Gandhi, Swaraj meant far more than the mere replacement of British rulers with Indian administrators.",
  "True Swaraj signified self-governance, moral self-control, and the empowerment of every individual and village community to manage their own affairs independently.",
  "Inspired by John Ruskin's Unto This Last, Gandhi championed Sarvodaya, the upliftment and well-being of every member of society, particularly the poorest and most marginalized (Antyodaya).\n",
  "He believed that the true measure of a civilization lies in how it treats its weakest citizens.",
  "Upon returning to India in 1915, Gandhi toured the country extensively to understand the plight of ordinary Indians before launching a series of historic mass movements.",
  "Gandhi first tested his methods on Indian soil in Champaran, Bihar in 1917, where he fought for indigo farmers forced into exploitative cultivation by British planters.",
  "This was swiftly followed by the Kheda Satyagraha for tax relief for famine-hit peasants and the Ahmedabad Mill Strike for fair wages for textile workers.",
  "Shocked by the Rowlatt Act and the brutal Jallianwala Bagh massacre of 1919, Gandhi launched the Non-Cooperation Movement.\n",
  "He urged Indians to boycott British courts, schools, titles, and foreign cloth, promoting Swadeshi (indigenous goods) and the spinning wheel (Charkha) as tools of economic self-reliance.",
  "Challenging the unjust British monopoly on salt, Gandhi led a historic 240-mile march from Sabarmati Ashram to the coastal village of Dandi in March and April 1930.",
  "Picking up a handful of natural salt from the shore ignited nationwide civil disobedience, uniting Indians across caste, class, and gender lines.\n",
  "Amid World War II, Gandhi issued the clarion call of Do or Die (Karo Ya Maro) in August 1942, demanding an immediate end to British rule.\n",
  "Despite the immediate arrest of Gandhi and the entire Congress leadership, the movement shook the foundations of the British Raj beyond recovery.\n",
  "Gandhi firmly believed that political freedom would remain hollow unless accompanied by deep social transformation from within Indian society.\n",
  "Gandhi waged a lifelong crusade against caste discrimination and untouchability, which he condemned as a moral stain on Hinduism.\n",
  "He lived alongside marginalized communities, cleaned latrines himself to break caste taboos, and worked tirelessly to open temples, wells, and schools to all sections of society.\n",
  "Throughout his life, Gandhi worked relentlessly to foster communal harmony between Hindus and Muslims, viewing unity among all faiths as essential for a strong, peaceful nation.\n",
  "Even during the tragic violence of Partition in 1947, he walked barefoot through riot-torn regions like Noakhali and Calcutta to restore peace.\n",
  "Envisioning India as a nation of self-reliant republics living in its villages, Gandhi promoted cottage industries, village sanitation, and Nai Talim (Basic Education), an educational model combining intellectual learning with practical handicrafts and dignity of labor.\n",
  "Gandhi's legacy transcended national boundaries, establishing a universal blueprint for peaceful resistance against oppression across the twentieth and twenty-first centuries.\n",
  "Leaders such as Dr. Martin Luther King Jr. during the American Civil Rights Movement, Nelson Mandela in the struggle against Apartheid in South Africa, and Aung San Suu Kyi in Myanmar openly acknowledged Gandhi's philosophy of non-violence as their guiding light.\n",
  "In honor of his timeless message of peace, the United Nations General Assembly declared October 2, Gandhi's birth anniversary, as the International Day of Non-Violence.\n",
  "He engaged in constructive yet sharp philosophical exchanges with contemporaries such as Dr. B.R. Ambedkar on the pace and methods of social reform, and Subhas Chandra Bose on militant versus non-violent strategies against colonialism.\n",
  "Albert Einstein famously remarked of Gandhi that generations to come would scarce believe that such a one as this ever in flesh and blood walked upon this earth.",
  "Gandhi's journey was not without intense ideological debates and personal trials.",
  "Furthermore, the partition of India in August 1947 caused him profound anguish, leading him to spend Independence Day fasting and praying for peace in Calcutta rather than celebrating in New Delhi.\n",
  "On January 30, 1948, while walking to his evening prayer meeting at Birla House in New Delhi, Mahatma Gandhi was assassinated by Nathuram Godse.\n",
  "His final words, Hey Ram, echoed the spiritual devotion that had guided his entire existence, leaving a grieving nation and world to mourn the loss of an apostle of peace.\n",
  "From a modest childhood in Porbandar to becoming the moral conscience of humanity, Mahatma Gandhi demonstrated that truth and non-violence are infinitely more powerful than weapons of war.\n",
  "He gave India its freedom, awakened the dignity of the common citizen, and gifted the world an eternal philosophy of peaceful coexistence.\n",
  "Nearly eight decades after his passing, Gandhi's life remains his greatest message, a timeless beacon guiding humanity toward justice, compassion, and enduring peace."
].join(" ");
const dataMahatmaGandhiHindiParagraph = [
  "मोहनदास करमचंद गांधी, जिन्हें दुनिया भर में महात्मा गांधी के रूप में सम्मान दिया जाता है और प्यार से बापू कहकर याद किया जाता है, केवल एक राजनीतिक नेता ही नहीं थे, बल्कि वे भारत के स्वतंत्रता संग्राम के नैतिक मार्गदर्शक और आध्यात्मिक निर्माता भी थे।",
  "2 अक्टूबर 1869 को गुजरात के पोरबंदर में जन्मे गांधीजी ने भारत के स्वतंत्रता आंदोलन को एक सीमित राजनीतिक मंच से निकालकर करोड़ों लोगों के जन-आंदोलन में बदल दिया।",
  "सत्य और अहिंसा के प्रति उनके अटूट समर्पण ने आधुनिक इतिहास की दिशा बदल दी और यह साबित कर दिया कि नैतिक साहस दुनिया के सबसे शक्तिशाली साम्राज्य को भी उखाड़ फेंक सकता है।",
  "दुनिया भर में अपने साधारण हाथ से काते गए खादी के वस्त्रों, गोल चश्मे और लकड़ी की लाठी से पहचाने जाने वाले गांधीजी शांति, आत्मनिर्भरता और मानवीय गरिमा के एक अमर प्रतीक बन गए।",
  "औपनिवेशिक अत्याचार के खिलाफ निहत्थे किसानों का नेतृत्व करने से लेकर सामाजिक सद्भाव और ग्रामीण आत्मनिर्भरता को बढ़ावा देने तक, उन्होंने राजनीतिक स्वतंत्रता और आध्यात्मिक जागृति के बीच की दूरी को पाट दिया।",
  "उनका जीवन और दर्शन भारत की सीमाओं से परे जाकर नागरिक अधिकार आंदोलनों और वैश्विक नेताओं को आज भी प्रेरित करते हैं।",
  "एक संकोची युवा छात्र से एक क्रांतिकारी जननेता बनने तक की गांधीजी की यात्रा उनकी शिक्षा और विदेश में बिताए गए शुरुआती अनुभवों से गहराई से प्रभावित थी।",
  "गुजरात के एक धार्मिक परिवार में अपने पिता करमचंद गांधी और अत्यंत धार्मिक माता पुतलीबाई द्वारा पालित-पोषित युवा मोहनदास ने बचपन में ही सत्यनिष्ठा, सहिष्णुता और आत्म-अनुशासन के गुण आत्मसात कर लिए थे।",
  "अपनी स्कूली शिक्षा पूरी करने के बाद, वे 1888 में इनर टेंपल से कानून की पढ़ाई करने लंदन गए और 1891 में बैरिस्टर की डिग्री प्राप्त कर भारत लौट आए।",
  "1893 में, गांधीजी ने दक्षिण अफ्रीका में एक कानूनी कार्य स्वीकार किया, जहां उन्हें भारतीय प्रवासियों के साथ होने वाले गंभीर नस्लीय भेदभाव का सामना करना पड़ा।",
  "निर्णायक मोड़ पीटरमैरिट्जबर्ग रेलवे स्टेशन पर आया, जहां वैध टिकट होने के बावजूद उन्हें प्रथम श्रेणी के रेल डिब्बे से बाहर फेंक दिया गया।",
  "इस अपमान ने अन्याय के खिलाफ लड़ने के उनके संकल्प को जगा दिया।",
  "दक्षिण अफ्रीका में अपने 21 वर्षों के प्रवास के दौरान, गांधीजी ने नटाल इंडियन कांग्रेस की स्थापना की और सत्य तथा आत्मबल पर आधारित अहिंसक प्रतिरोध की एक क्रांतिकारी पद्धति सत्याग्रह को विकसित किया।",
  "शांतिपूर्ण विरोध प्रदर्शनों, पदयात्राओं और स्वेच्छा से जेल जाने के माध्यम से उन्होंने दक्षिण अफ्रीकी सरकार को कई भेदभावपूर्ण कानूनों को रद्द करने के लिए मजबूर किया और जनवरी 1915 में एक अनुभवी नेता के रूप में भारत लौटे।",
  "गांधीजी के राजनीतिक कार्य उनके गहरे नैतिक और दार्शनिक सिद्धांतों से अभिन्न रूप से जुड़े हुए थे, जिन्होंने गांधीवादी विचारधारा की नींव रखी।",
  "गांधीजी के लिए सत्य ही परम वास्तविकता थी, और अहिंसा इसे प्राप्त करने का एकमात्र पवित्र माध्यम था।",
  "उन्होंने अहिंसा को निष्क्रिय कायरता के रूप में नहीं, बल्कि बिना किसी घृणा या प्रतिशोध के अत्याचार का सामना करने के सर्वोच्च साहस के रूप में परिभाषित किया।",
  "गांधीजी के लिए स्वराज का अर्थ केवल ब्रिटिश शासकों की जगह भारतीय प्रशासकों को बिठाने से कहीं अधिक था।",
  "सच्चे स्वराज का अर्थ स्वशासन, नैतिक आत्म-नियंत्रण और प्रत्येक व्यक्ति तथा ग्राम समुदाय को अपने मामलों का स्वतंत्र रूप से प्रबंधन करने के लिए सशक्त बनाना था।",
  "जॉन रस्किन की पुस्तक अनटू दिस लास्ट से प्रेरित होकर गांधीजी ने सर्वोदय, अर्थात समाज के प्रत्येक सदस्य और विशेष रूप से सबसे गरीब तथा वंचित वर्ग (अंत्योदय) के उत्थान और कल्याण का समर्थन किया।",
  "उनका मानना था कि किसी भी सभ्यता की सच्ची पहचान इस बात से होती है कि वह अपने सबसे कमजोर नागरिकों के साथ कैसा व्यवहार करती है।",
  "1915 में भारत लौटने के बाद, ऐतिहासिक जन-आंदोलनों की श्रृंखला शुरू करने से पहले गांधीजी ने आम भारतीयों की दुर्दशा को समझने के लिए पूरे देश का व्यापक दौरा किया।",
  "गांधीजी ने भारतीय धरती पर अपने तरीकों का पहला प्रयोग 1917 में बिहार के चंपारण में किया, जहां उन्होंने ब्रिटिश बागान मालिकों द्वारा शोषणकारी खेती के लिए मजबूर किए गए नील किसानों के लिए संघर्ष किया।",
  "इसके तुरंत बाद अकाल पीड़ित किसानों को कर में राहत दिलाने के लिए खेड़ा सत्याग्रह और कपड़ा मिल मजदूरों को उचित मजदूरी दिलाने के लिए अहमदाबाद मिल हड़ताल हुई।",
  "रॉलेट एक्ट और 1919 के क्रूर जलियांवाला बाग हत्याकांड से आहत होकर गांधीजी ने असहयोग आंदोलन शुरू किया।",
  "उन्होंने भारतीयों से ब्रिटिश अदालतों, स्कूलों, उपाधियों और विदेशी कपड़ों का बहिष्कार करने का आग्रह किया और आर्थिक आत्मनिर्भरता के साधन के रूप में स्वदेशी वस्तुओं और चरखे को बढ़ावा दिया।",
  "नमक पर अन्यायपूर्ण ब्रिटिश एकाधिकार को चुनौती देते हुए, गांधीजी ने मार्च और अप्रैल 1930 में साबरमती आश्रम से तटीय गांव दांडी तक 240 मील की ऐतिहासिक पदयात्रा का नेतृत्व किया।",
  "समुद्र तट से मुट्ठी भर प्राकृतिक नमक उठाकर उन्होंने देशव्यापी सविनय अवज्ञा आंदोलन की शुरुआत की, जिसने जाति, वर्ग और लिंग की सीमाओं से ऊपर उठकर भारतीयों को एकजुट किया।",
  "द्वितीय विश्व युद्ध के बीच, गांधीजी ने अगस्त 1942 में ब्रिटिश शासन को तत्काल समाप्त करने की मांग करते हुए करो या मरो का आह्वान किया।",
  "गांधीजी और संपूर्ण कांग्रेस नेतृत्व की तत्काल गिरफ्तारी के बावजूद, इस आंदोलन ने ब्रिटिश राज की नींव को पूरी तरह हिलाकर रख दिया।",
  "गांधीजी का दृढ़ विश्वास था कि जब तक भारतीय समाज के भीतर गहरा सामाजिक परिवर्तन नहीं होता, तब तक राजनीतिक स्वतंत्रता अधूरी रहेगी।",
  "गांधीजी ने जातिगत भेदभाव और अस्पृश्यता के खिलाफ आजीवन धर्मयुद्ध चलाया, जिसकी उन्होंने हिंदू धर्म पर एक नैतिक कलंक के रूप में निंदा की।",
  "वे वंचित समुदायों के साथ रहे, जातिगत वर्जनाओं को तोड़ने के लिए स्वयं शौचालयों की सफाई की और समाज के सभी वर्गों के लिए मंदिरों, कुओं और स्कूलों को खोलने के लिए अथक प्रयास किया।",
  "अपने पूरे जीवन में गांधीजी ने हिंदुओं और मुसलमानों के बीच सांप्रदायिक सद्भाव को बढ़ावा देने के लिए निरंतर काम किया और एक मजबूत तथा शांतिपूर्ण राष्ट्र के लिए सभी धर्मों की एकता को आवश्यक माना।",
  "1947 के विभाजन की दुखद हिंसा के दौरान भी, वे शांति बहाल करने के लिए नोआखली और कलकत्ता जैसे दंगाग्रस्त क्षेत्रों में नंगे पांव पैदल चले।",
  "भारत को गांवों में बसने वाले आत्मनिर्भर गणराज्यों के राष्ट्र के रूप में देखते हुए, गांधीजी ने कुटीर उद्योगों, ग्राम स्वच्छता और नई तालीम (बुनियादी शिक्षा) को बढ़ावा दिया, जो बौद्धिक शिक्षा को व्यावहारिक हस्तशिल्प और श्रम की गरिमा के साथ जोड़ने वाला एक शैक्षिक मॉडल था।",
  "गांधीजी की विरासत राष्ट्रीय सीमाओं से पार चली गई और बीसवीं तथा इक्कीसवीं सदी में उत्पीड़न के खिलाफ शांतिपूर्ण प्रतिरोध के लिए एक सार्वभौमिक रूपरेखा स्थापित की।",
  "अमेरिकी नागरिक अधिकार आंदोलन के दौरान डॉ. मार्टिन लूथर किंग जूनियर, दक्षिण अफ्रीका में रंगभेद के खिलाफ संघर्ष में नेल्सन मंडेला और म्यांमार में आंग सान सू की जैसे नेताओं ने खुले तौर पर गांधीजी के अहिंसा के दर्शन को अपना मार्गदर्शक प्रकाश स्वीकार किया।",
  "शांति के उनके शाश्वत संदेश के सम्मान में, संयुक्त राष्ट्र महासभा ने गांधीजी की जयंती 2 अक्टूबर को अंतर्राष्ट्रीय अहिंसा दिवस के रूप में घोषित किया।",
  "अल्बर्ट आइंस्टीन ने गांधीजी के बारे में प्रसिद्ध रूप से कहा था कि आने वाली पीढ़ियां शायद ही विश्वास कर पाएंगी कि हाड़-मांस का बना ऐसा कोई व्यक्ति कभी इस धरती पर चला था।",
  "गांधीजी की यात्रा गहन वैचारिक बहसों और व्यक्तिगत परीक्षाओं से अछूती नहीं थी।",
  "सामाजिक सुधार की गति और तरीकों पर डॉ. बी.आर. अंबेडकर के साथ और उपनिवेशवाद के खिलाफ उग्र बनाम अहिंसक रणनीतियों पर सुभाष चंद्र बोस के साथ उनके रचनात्मक लेकिन तीखे दार्शनिक विचार-विमर्श हुए।",
  "इसके अलावा, अगस्त 1947 में भारत के विभाजन ने उन्हें गहरा आघात पहुंचाया, जिसके कारण उन्होंने नई दिल्ली में जश्न मनाने के बजाय कलकत्ता में उपवास और शांति के लिए प्रार्थना करते हुए स्वतंत्रता दिवस बिताया।",
  "30 जनवरी 1948 को नई दिल्ली के बिड़ला हाउस में अपनी शाम की प्रार्थना सभा में जाते समय नाथूराम गोडसे ने महात्मा गांधी की हत्या कर दी।",
  "उनके अंतिम शब्द हे राम उस आध्यात्मिक भक्ति की गूंज थे जिसने उनके पूरे अस्तित्व का मार्गदर्शन किया था, और शांति के इस दूत के जाने से पूरा देश और दुनिया शोक में डूब गई।",
  "पोरबंदर के एक साधारण बचपन से लेकर मानवता की नैतिक चेतना बनने तक, महात्मा गांधी ने यह सिद्ध किया कि सत्य और अहिंसा युद्ध के हथियारों से कहीं अधिक शक्तिशाली हैं।",
  "उन्होंने भारत को स्वतंत्रता दिलाई, आम नागरिक के आत्मसम्मान को जगाया और दुनिया को शांतिपूर्ण सह-अस्तित्व का एक शाश्वत दर्शन उपहार में दिया।",
  "उनके निधन के लगभग आठ दशक बाद भी गांधीजी का जीवन ही उनका सबसे बड़ा संदेश बना हुआ है, जो मानवता को न्याय, करुणा और स्थायी शांति की ओर मार्गदर्शन करने वाला एक शाश्वत प्रकाश स्तंभ है।"
].join(" ");
const jawaharlalNehruHindiParagraph = [
  "पंडित जवाहरलाल नेहरू, जिन्हें आधुनिक भारत के निर्माता के रूप में जाना जाता है और बच्चों द्वारा प्यार से चाचा नेहरू कहकर पुकारा जाता है, केवल एक करिश्माई राजनेता ही नहीं थे, बल्कि वे स्वतंत्र भारत के प्रथम प्रधानमंत्री और लोकतांत्रिक संस्थानों के प्रमुख शिल्पकार भी थे।",
  "14 नवंबर 1889 को उत्तर प्रदेश के इलाहाबाद (वर्तमान प्रयागराज) में जन्मे नेहरूजी ने भारतीय स्वतंत्रता संग्राम को एक आधुनिक, धर्मनिरपेक्ष और वैज्ञानिक दृष्टिकोण प्रदान किया।",
  "लोकतंत्र, समाजवाद, धर्मनिरपेक्षता और गुटनिरपेक्षता के प्रति उनके अटूट समर्पण ने नव-स्वतंत्र भारत की नींव को मजबूत किया और देश को विश्व मंच पर एक सम्मानजनक स्थान दिलाया।",
  "अपनी बंदगला अचकन और गुलाब के फूल के साथ पहचाने जाने वाले नेहरूजी प्रगतिशील सोच, वैज्ञानिक चेतना और विश्व शांति के एक प्रभावशाली प्रतीक बन गए।",
  "औपनिवेशिक शासन के खिलाफ लंबा संघर्ष करने से लेकर स्वतंत्र भारत में बड़े बांधों, उद्योगों और उच्च शिक्षण संस्थानों की स्थापना करने तक, उन्होंने भारत को एक पारंपरिक समाज से आधुनिक राष्ट्र बनने की दिशा में आगे बढ़ाया।",
  "उनके विचार और नीतियां आज भी भारत की लोकतांत्रिक व्यवस्था और विदेश नीति का मार्गदर्शन करती हैं।",
  "एक संपन्न परिवार के युवा छात्र से एक समर्पित स्वतंत्रता सेनानी बनने तक की नेहरूजी की यात्रा उनकी उच्च शिक्षा और महात्मा गांधी के संपर्क में आने से गहराई से प्रभावित थी।",
  "इलाहाबाद के आनंद भवन में अपने पिता मोतीलाल नेहरू और माता स्वरूपरानी के संरक्षण में पले-बढ़े जवाहरलाल को बचपन में ही उत्कृष्ट शिक्षा और वैश्विक दृष्टिकोण प्राप्त हुआ।",
  "अपनी प्रारंभिक शिक्षा के बाद, वे इंग्लैंड गए जहां उन्होंने हैरो स्कूल और कैम्ब्रिज के ट्रिनिटी कॉलेज से विज्ञान की पढ़ाई की, और फिर इनर टेंपल से कानून की डिग्री प्राप्त कर 1912 में बैरिस्टर के रूप में भारत लौटे।",
  "भारत लौटने के बाद उन्होंने इलाहाबाद उच्च न्यायालय में वकालत शुरू की, लेकिन देश की राजनीतिक परिस्थितियों ने उन्हें जल्द ही स्वतंत्रता आंदोलन की ओर आकर्षित कर लिया।",
  "निर्णायक मोड़ तब आया जब वे 1916 में महात्मा गांधी से मिले और जलियांवाला बाग हत्याकांड तथा किसानों के आंदोलनों ने उन्हें ब्रिटिश शासन के खिलाफ सक्रिय रूप से खड़ा कर दिया।",
  "इस अनुभव ने उनके जीवन की दिशा बदल दी और उन्होंने विलासितापूर्ण जीवन त्याग कर देश की आजादी के लिए खुद को पूरी तरह समर्पित कर दिया।",
  "स्वतंत्रता संग्राम के दौरान नेहरूजी ने भारतीय राष्ट्रीय कांग्रेस के एक प्रमुख युवा नेता के रूप में उभरते हुए असहयोग आंदोलन, सविनय अवज्ञा आंदोलन और भारत छोड़ो आंदोलन में अग्रणी भूमिका निभाई।",
  "ब्रिटिश हुकूमत के खिलाफ संघर्ष करते हुए उन्होंने अपने जीवन के लगभग नौ वर्ष विभिन्न जेलों में बिताए, जहां उन्होंने विश्व इतिहास की झलक, मेरी कहानी और भारत की खोज जैसी कालजयी पुस्तकों की रचना की।",
  "1929 के ऐतिहासिक लाहौर अधिवेशन में कांग्रेस अध्यक्ष के रूप में नेहरूजी ने पूर्ण स्वराज का प्रस्ताव पारित किया और रावी नदी के तट पर तिरंगा फहराया।",
  "नेहरूजी के राजनीतिक कार्य उनके गहरे लोकतांत्रिक, धर्मनिरपेक्ष और वैज्ञानिक सिद्धांतों से जुड़े हुए थे, जिन्होंने आधुनिक भारत की विकास यात्रा की नींव रखी।",
  "उनका मानना था कि भारत की विविधता ही उसकी सबसे बड़ी ताकत है और सभी धर्मों तथा समुदायों को समान अधिकार मिलना एक सशक्त राष्ट्र के लिए अनिवार्य है।",
  "उन्होंने अंधविश्वास और रूढ़िवादिता के स्थान पर वैज्ञानिक दृष्टिकोण अपनाने पर जोर दिया, जिसे वे किसी भी समाज की वास्तविक प्रगति का आधार मानते थे।",
  "नेहरूजी के लिए स्वतंत्रता का अर्थ केवल विदेशी शासन से मुक्ति नहीं था, बल्कि गरीबी, अशिक्षा और सामाजिक असमानता को समाप्त कर प्रत्येक नागरिक को गरिमापूर्ण जीवन प्रदान करना था।",
  "15 अगस्त 1947 को जब भारत स्वतंत्र हुआ, तब नेहरूजी ने संविधान सभा में अपना ऐतिहासिक भाषण नियति से साक्षात्कार दिया, जो विश्व इतिहास के सर्वश्रेष्ठ भाषणों में गिना जाता है।",
  "स्वतंत्र भारत के प्रथम प्रधानमंत्री के रूप में उनके सामने विभाजन की त्रासदी, शरणार्थियों के पुनर्वास, रियासतों के एकीकरण और एक कमजोर अर्थव्यवस्था को संभालने जैसी विशाल चुनौतियां थीं।",
  "इन कठिन परिस्थितियों के बावजूद, नेहरूजी ने योजना आयोग की स्थापना की और पंचवर्षीय योजनाओं के माध्यम से देश के सुनियोजित आर्थिक और औद्योगिक विकास की शुरुआत की।",
  "उन्होंने भाखड़ा नांगल जैसे विशाल बांधों, इस्पात संयंत्रों और बिजली परियोजनाओं को आधुनिक भारत के मंदिर कहकर संबोधित किया, जिससे कृषि और उद्योग दोनों को नई गति मिली।",
  "उच्च शिक्षा और अनुसंधान को बढ़ावा देने के लिए उन्होंने भारतीय प्रौद्योगिकी संस्थान (आईआईटी), भारतीय प्रबंधन संस्थान (आईआईएम), अखिल भारतीय आयुर्विज्ञान संस्थान (एम्स) और परमाणु ऊर्जा आयोग की स्थापना में निर्णायक भूमिका निभाई।",
  "सामाजिक सुधार के क्षेत्र में नेहरूजी ने हिंदू कोड बिल के माध्यम से महिलाओं को संपत्ति, विवाह और उत्तराधिकार में समान कानूनी अधिकार दिलाने के लिए कड़ा संघर्ष किया।",
  "उन्होंने सार्वभौमिक वयस्क मताधिकार का पुरजोर समर्थन किया, जिससे बिना किसी जाति, धर्म या लिंग भेदभाव के भारत के प्रत्येक नागरिक को वोट देने का अधिकार प्राप्त हुआ।",
  "अंतर्राष्ट्रीय राजनीति में नेहरूजी ने शीत युद्ध के तनावपूर्ण दौर में अमेरिका या सोवियत संघ में से किसी भी सैन्य गुट में शामिल होने के बजाय गुटनिरपेक्ष आंदोलन की नींव रखी।",
  "उन्होंने शांतिपूर्ण सह-अस्तित्व के पांच सिद्धांतों अर्थात पंचशील का प्रतिपादन किया और एशिया तथा अफ्रीका के नव-स्वतंत्र देशों की आवाज को वैश्विक मंच पर मजबूती से उठाया।",
  "विश्व शांति, उपनिवेशवाद के अंत और परमाणु निरस्त्रीकरण के प्रति उनकी प्रतिबद्धता ने उन्हें बीसवीं सदी के सबसे सम्मानित वैश्विक राजनेताओं की श्रेणी में खड़ा कर दिया।",
  "हालांकि, नेहरूजी का कार्यकाल चुनौतियों और आलोचनाओं से मुक्त नहीं रहा, विशेष रूप से कश्मीर मुद्दे के प्रबंधन और 1962 के भारत-चीन युद्ध को लेकर उनकी नीतियों पर गहन ऐतिहासिक बहस होती रही है।",
  "1962 के युद्ध के आघात ने उनके स्वास्थ्य पर गहरा प्रतिकूल प्रभाव डाला, जिससे वे पूरी तरह उबर नहीं सके।",
  "27 मई 1964 को नई दिल्ली में हृदय गति रुकने से पंडित जवाहरलाल नेहरू का निधन हो गया, जिससे पूरे देश में शोक की लहर दौड़ गई।",
  "इलाहाबाद के एक संपन्न परिवार से लेकर स्वतंत्र भारत के पहले प्रधानमंत्री बनने तक, जवाहरलाल नेहरू ने यह सिद्ध किया कि लोकतांत्रिक मूल्य और वैज्ञानिक सोच किसी भी राष्ट्र को आत्मनिर्भर बना सकते हैं।",
  "उन्होंने भारत को एक मजबूत संवैधानिक ढांचा, आधुनिक संस्थाएं और धर्मनिरपेक्ष लोकतंत्र की जीवंत परंपरा प्रदान की।",
  "उनके निधन के दशकों बाद भी नेहरूजी का योगदान आधुनिक भारत की नींव में रचा-बसा है, जो देश को प्रगति, ज्ञान और लोकतांत्रिक मूल्यों के पथ पर आगे बढ़ने की प्रेरणा देता रहता है।"
].join(" ");
const jawaharlalNehruEnglishParagraph = [
  "Pandit Jawaharlal Nehru, widely regarded as the architect of modern India and affectionately remembered by children as Chacha Nehru, was not merely a charismatic statesman, but also the first Prime Minister of independent India and the chief builder of its democratic institutions.",
  "Born on November 14, 1889, in Allahabad (now Prayagraj), Uttar Pradesh, Nehru brought a modern, secular, and scientific outlook to the Indian freedom struggle.",
  "His unwavering commitment to democracy, socialism, secularism, and non-alignment strengthened the foundation of newly independent India and earned the nation a respected place on the world stage.",
  "Recognized globally by his signature bandhgala achkan and a red rose, Nehru became an influential symbol of progressive thinking, scientific temper, and world peace.",
  "From leading a long struggle against colonial rule to establishing major dams, industries, and premier educational institutions in independent India, he guided the country's transition from a traditional society into a modern nation.",
  "His ideas and policies continue to guide India's democratic framework and foreign policy even today.",
  "Nehru's journey from a young student of an affluent family to a dedicated freedom fighter was deeply shaped by his higher education and his association with Mahatma Gandhi.",
  "Raised at Anand Bhavan in Allahabad under the guidance of his father Motilal Nehru and mother Swarup Rani, young Jawaharlal received an excellent education and a global perspective early in life.",
  "Following his early schooling, he went to England where he studied natural sciences at Harrow School and Trinity College, Cambridge, and later earned a law degree from the Inner Temple, returning to India as a barrister in 1912.",
  "Upon returning to India, he began practicing law at the Allahabad High Court, but the country's political climate soon drew him toward the independence movement.",
  "The turning point came when he met Mahatma Gandhi in 1916, and events like the Jallianwala Bagh massacre and peasant movements propelled him into active resistance against British rule.",
  "This experience transformed the direction of his life, leading him to renounce a life of luxury and dedicate himself completely to the nation's freedom.",
  "During the freedom struggle, Nehru emerged as a prominent youth leader of the Indian National Congress, playing a leading role in the Non-Cooperation Movement, the Civil Disobedience Movement, and the Quit India Movement.",
  "While fighting against British rule, he spent nearly nine years of his life in various prisons, where he authored timeless books such as Glimpses of World History, An Autobiography, and The Discovery of India.",
  "At the historic 1929 Lahore Session, as Congress President, Nehru passed the resolution for Purna Swaraj (Complete Independence) and hoisted the tricolor on the banks of the Ravi River.",
  "Nehru's political actions were rooted in his deep democratic, secular, and scientific principles, which laid the foundation for modern India's developmental journey.",
  "He firmly believed that India's diversity was its greatest strength and that equal rights for all religions and communities were essential for a strong nation.",
  "He emphasized adopting a scientific temper in place of superstition and orthodoxy, viewing it as the true basis for any society's progress.",
  "For Nehru, freedom meant far more than liberation from foreign rule; it meant eradicating poverty, illiteracy, and social inequality to provide every citizen with a dignified life.",
  "When India gained independence on August 15, 1947, Nehru delivered his historic Tryst with Destiny speech in the Constituent Assembly, regarded as one of the greatest speeches in world history.",
  "As the first Prime Minister of independent India, he faced monumental challenges including the tragedy of Partition, rehabilitation of refugees, integration of princely states, and managing a fragile economy.",
  "Despite these daunting circumstances, Nehru established the Planning Commission and initiated planned economic and industrial development through Five-Year Plans.",
  "He famously described giant dams like Bhakra Nangal, steel plants, and power projects as the Temples of Modern India, giving fresh momentum to both agriculture and industry.",
  "To promote higher education and research, he played a decisive role in establishing the Indian Institutes of Technology (IITs), Indian Institutes of Management (IIMs), All India Institute of Medical Sciences (AIIMS), and the Atomic Energy Commission.",
  "In the sphere of social reform, Nehru fought tirelessly through the Hindu Code Bills to secure equal legal rights for women in property, marriage, and inheritance.",
  "He strongly championed universal adult franchise, granting every Indian citizen the right to vote regardless of caste, religion, or gender.",
  "In international politics, during the tense era of the Cold War, Nehru laid the foundation of the Non-Aligned Movement (NAM) rather than joining either the American or Soviet military blocs.",
  "He formulated the five principles of peaceful coexistence known as Panchsheel and strongly voiced the aspirations of newly independent Asian and African nations on global platforms.",
  "His commitment to world peace, decolonization, and nuclear disarmament placed him among the most respected global statesmen of the twentieth century.",
  "However, Nehru's tenure was not free from challenges and criticism, particularly regarding the handling of the Kashmir issue and his policies leading up to the 1962 Sino-Indian War, which remain subjects of deep historical debate.",
  "The shock of the 1962 conflict took a heavy toll on his health, from which he never fully recovered.",
  "On May 27, 1964, Pandit Jawaharlal Nehru passed away in New Delhi following a heart attack, plunging the entire nation into deep mourning.",
  "From an affluent upbringing in Allahabad to becoming the first Prime Minister of free India, Jawaharlal Nehru proved that democratic values and scientific thinking can make any nation self-reliant.",
  "He gifted India a robust constitutional framework, modern institutions, and a vibrant tradition of secular democracy.",
  "Decades after his passing, Nehru's contributions remain woven into the foundation of modern India, continuing to inspire the country on the path of progress, knowledge, and democratic values."
].join(" ");
const brAmbedkarHindiParagraph = [
  "डॉ. भीमराव रामजी अंबेडकर, जिन्हें देश भर में बाबासाहेब के रूप में सम्मान दिया जाता है, न केवल भारतीय संविधान के प्रमुख शिल्पकार थे, बल्कि एक महान विधिवेत्ता, अर्थशास्त्री, समाज सुधारक और मानवीय गरिमा के अथक योद्धा भी थे।",
  "14 अप्रैल 1891 को मध्य प्रदेश के महू में एक वंचित महार परिवार में जन्मे अंबेडकर ने बचपन से ही जातिगत भेदभाव और अस्पृश्यता की कठोर वास्तविकताओं का सामना किया।",
  "स्कूल और समाज में गंभीर सामाजिक बाधाओं का सामना करने के बावजूद, उनकी असाधारण बुद्धिमत्ता और दृढ़ संकल्प ने उन्हें अपनी पीढ़ी के सबसे शिक्षित नेताओं में से एक बना दिया।",
  "दुनिया भर में अपने नीले थ्री-पीस सूट, गोल चश्मे और हाथ में संविधान की प्रति के साथ पहचाने जाने वाले बाबासाहेब सामाजिक न्याय, समानता और संवैधानिक नैतिकता के एक अमर प्रतीक बन गए।",
  "उत्पीड़ित समुदायों के बुनियादी मानवाधिकारों के लिए लड़ने से लेकर आधुनिक भारत की कानूनी और आर्थिक नींव रखने तक, उनके जीवन ने देश के सामाजिक ताने-बाने को बदल दिया।",
  "उनके लेख, भाषण और संवैधानिक दृष्टिकोण आज भी लाखों लोगों को सशक्त बनाते हैं और भारत की लोकतांत्रिक यात्रा का मार्गदर्शन करते हैं।",
  "व्यवस्थागत उत्पीड़न से निकलकर वैश्विक शैक्षणिक उत्कृष्टता तक पहुंचने की अंबेडकर की यात्रा आधुनिक इतिहास की सबसे प्रेरक कहानियों में से एक है।",
  "बड़ौदा के महाराजा सयाजीराव गायकवाड़ तृतीय जैसे प्रगतिशील सुधारकों के सहयोग से उन्होंने मुंबई के एल्फिंस्टन कॉलेज से स्नातक की डिग्री प्राप्त की और 1913 में उच्च शिक्षा के लिए अमेरिका चले गए।",
  "न्यूयॉर्क के कोलंबिया विश्वविद्यालय से उन्होंने अर्थशास्त्र में एम.ए. और पीएच.डी. की उपाधि प्राप्त की, इसके बाद लंदन स्कूल ऑफ इकोनॉमिक्स से डी.एससी. किया और लंदन के ग्रेज इन से बैरिस्टर की योग्यता हासिल की।",
  "कानून, अर्थशास्त्र और राजनीति विज्ञान में अद्वितीय विशेषज्ञता के साथ अंबेडकर सदियों से जड़ें जमाए बैठी जाति व्यवस्था को समाप्त करने के दृढ़ संकल्प के साथ भारत लौटे।",
  "1924 में उन्होंने वंचित समुदायों में आत्मसम्मान और राजनीतिक चेतना जगाने के लिए शिक्षित बनो, संघर्ष करो और संगठित रहो के मूलमंत्र के साथ बहिष्कृत हितकारिणी सभा की स्थापना की।",
  "उन्होंने बुनियादी नागरिक अधिकारों के लिए ऐतिहासिक अहिंसक संघर्षों का नेतृत्व किया, जिनमें सार्वजनिक तालाब से पानी लेने के अधिकार के लिए 1927 का महाड़ सत्याग्रह और 1930 में नासिक का कालाराम मंदिर प्रवेश आंदोलन शामिल है।",
  "मूकनायक और बहिष्कृत भारत जैसे अपने समाचार पत्रों के माध्यम से उन्होंने शोषित वर्ग को एक सशक्त आवाज दी और सदियों पुराने सामाजिक अन्याय को चुनौती दी।",
  "लंदन में आयोजित गोलमेज सम्मेलनों में दलित वर्गों का प्रतिनिधित्व करते हुए अंबेडकर ने पृथक निर्वाचक मंडल और राजनीतिक सुरक्षा उपायों की पुरजोर वकालत की, जिसका परिणाम 1932 में महात्मा गांधी के साथ ऐतिहासिक पूना पैक्ट के रूप में सामने आया।",
  "जैसे-जैसे भारत स्वतंत्रता के करीब पहुंचा, अंबेडकर की गहन कानूनी विद्वता राष्ट्र-निर्माण की प्रक्रिया के लिए अपरिहार्य हो गई।",
  "1947 में स्वतंत्र भारत के प्रथम कानून एवं न्याय मंत्री और संविधान सभा की प्रारूप समिति के अध्यक्ष के रूप में नियुक्त होकर उन्होंने विश्व के सबसे लंबे लिखित संविधान के निर्माण का नेतृत्व किया।",
  "भारतीय संविधान में बाबासाहेब ने मौलिक अधिकारों को शामिल किया, अनुच्छेद 17 के तहत अस्पृश्यता को समाप्त किया, कानून के समक्ष समानता की गारंटी दी और ऐतिहासिक रूप से वंचित वर्गों के उत्थान के लिए आरक्षण की व्यवस्था की।",
  "उन्होंने प्रसिद्ध चेतावनी दी थी कि राजनीतिक लोकतंत्र तब तक स्थायी नहीं रह सकता जब तक कि वह स्वतंत्रता, समानता और बंधुत्व पर आधारित सामाजिक लोकतंत्र की नींव पर न टिका हो।",
  "संवैधानिक कानून के अलावा, अंबेडकर ने भारत के आर्थिक और संस्थागत विकास में भी अग्रणी योगदान दिया।",
  "भारतीय मुद्रा और बैंकिंग पर उनके शोध और हिल्टन यंग कमीशन के समक्ष प्रस्तुत किए गए उनके विचारों ने भारतीय रिजर्व बैंक (आरबीआई) की स्थापना की वैचारिक आधारशिला रखी।",
  "वायसराय की कार्यकारी परिषद में श्रम सदस्य के रूप में उन्होंने ऐतिहासिक सुधारों की वकालत की, जिनमें काम के घंटों को प्रतिदिन 12 से घटाकर 8 घंटे करना, समान काम के लिए समान वेतन, मातृत्व लाभ और कर्मचारी बीमा शामिल थे।",
  "उन्होंने भारत की युद्धोत्तर जल और विद्युत नीतियों को तैयार करने में भी दूरदर्शी भूमिका निभाई और दामोदर घाटी निगम तथा हीराकुंड बांध जैसी बहुउद्देशीय नदी घाटी परियोजनाओं में महत्वपूर्ण योगदान दिया।",
  "लैंगिक न्याय के क्षेत्र में बाबासाहेब ने महिलाओं को उत्तराधिकार, संपत्ति, विवाह और तलाक में समान अधिकार देने के लिए व्यापक हिंदू कोड बिल तैयार किया, और जब इस बिल को कड़े रूढ़िवादी विरोध का सामना करना पड़ा तो उन्होंने 1951 में मंत्रिमंडल से इस्तीफा दे दिया।",
  "14 अक्टूबर 1956 को नागपुर की दीक्षाभूमि में अंबेडकर ने अपने लाखों अनुयायियों के साथ बौद्ध धर्म स्वीकार किया और जातिगत भेदभाव से मुक्त एक तर्कसंगत तथा समतावादी मार्ग का आह्वान किया।",
  "अपनी महान कृति बुद्ध और उनका धम्म को पूरा करने के कुछ ही सप्ताह बाद, 6 दिसंबर 1956 को नई दिल्ली में डॉ. बी.आर. अंबेडकर का निधन हो गया, जिससे पूरा देश गहरे शोक में डूब गया।",
  "1990 में भारत सरकार ने राष्ट्र के प्रति उनकी अद्वितीय सेवाओं के सम्मान में उन्हें मरणोपरांत देश के सर्वोच्च नागरिक सम्मान भारत रत्न से सम्मानित किया।",
  "कक्षा के बाहर बैठने के लिए मजबूर किए गए एक बालक से लेकर भारत के सर्वोच्च कानून के मुख्य निर्माता बनने तक, बाबासाहेब अंबेडकर ने यह सिद्ध कर दिया कि ज्ञान और साहस सदियों के अन्याय पर विजय प्राप्त कर सकते हैं।",
  "उनके निधन के दशकों बाद भी उनकी विरासत भारतीय संविधान के प्रत्येक अनुच्छेद में जीवित है, जो आने वाली पीढ़ियों को एक सच्चे समतामूलक, न्यायपूर्ण और मानवीय समाज के निर्माण के लिए प्रेरित करती है।"
].join(" ");
const brAmbedkarEnglishParagraph = [
  "Dr. Bhimrao Ramji Ambedkar, revered across the nation as Babasaheb, was not only the principal architect of the Indian Constitution, but also a towering jurist, economist, social reformer, and relentless champion of human dignity.",
  "Born on April 14, 1891, in Mhow, Madhya Pradesh, into a marginalized Mahar family, Ambedkar experienced the harsh realities of caste discrimination and untouchability from early childhood.",
  "Despite facing severe social barriers in school and society, his extraordinary intellect and determination propelled him to become one of the most educated leaders of his generation.",
  "Recognized globally by his signature blue three-piece suit, round glasses, and a copy of the Constitution in hand, Babasaheb became an enduring symbol of social justice, equality, and constitutional morality.",
  "From fighting for the basic human rights of oppressed communities to laying the legal and economic foundations of modern India, his life transformed the social fabric of the nation.",
  "His writings, speeches, and constitutional vision continue to empower millions and guide India's democratic journey even today.",
  "Ambedkar's rise from systemic oppression to global academic excellence stands as one of the most inspiring stories in modern history.",
  "Supported by progressive reformers like Maharaja Sayajirao Gaekwad III of Baroda, he earned a bachelor's degree from Elphinstone College in Mumbai before traveling to the United States in 1913.",
  "At Columbia University in New York, he earned his M.A. and Ph.D. in economics, followed by a D.Sc. from the London School of Economics and qualification as a barrister from Gray's Inn in London.",
  "Equipped with unmatched expertise in law, economics, and political science, Ambedkar returned to India determined to dismantle the entrenched caste hierarchy.",
  "In 1924, he founded the Bahishkrit Hitakarini Sabha with the guiding motto of Educate, Agitate, and Organize to awaken self-respect and political consciousness among marginalized communities.",
  "He led historic non-violent struggles for basic civil rights, including the Mahad Satyagraha of 1927 to assert the right of untouchables to draw water from public tanks, and the Kalaram Temple entry movement in Nashik in 1930.",
  "Through his newspapers such as Mooknayak and Bahishkrit Bharat, he gave a powerful voice to the voiceless and challenged centuries-old social injustices.",
  "Representing the Depressed Classes at the Round Table Conferences in London, Ambedkar advocated tirelessly for separate electorates and political safeguards, culminating in the historic Poona Pact of 1932 with Mahatma Gandhi.",
  "As India approached independence, Ambedkar's profound legal scholarship made him indispensable to the nation-building process.",
  "Appointed as independent India's first Minister of Law and Justice and Chairman of the Drafting Committee of the Constituent Assembly in 1947, he steered the creation of the world's longest written constitution.",
  "In the Indian Constitution, Babasaheb enshrined fundamental rights, abolished untouchability under Article 17, guaranteed equality before the law, and introduced affirmative action to uplift historically disadvantaged groups.",
  "He famously warned that political democracy cannot last unless it rests on the foundation of social democracy, defined by liberty, equality, and fraternity.",
  "Beyond constitutional law, Ambedkar made pioneering contributions to India's economic and institutional development.",
  "His research on Indian currency and banking laid the conceptual groundwork for the establishment of the Reserve Bank of India (RBI) following his submissions to the Hilton Young Commission.",
  "As a member of the Viceroy's Executive Council for Labor, he championed landmark reforms including the reduction of working hours from 12 to 8 hours per day, equal pay for equal work, maternity benefits, and employee insurance.",
  "He also played a visionary role in formulating India's post-war water and power policies, contributing to multi-purpose river valley projects like the Damodar Valley Corporation and the Hirakud Dam.",
  "In the sphere of gender justice, Babasaheb drafted the comprehensive Hindu Code Bill to grant women equal rights in inheritance, property, marriage, and divorce, resigning from the cabinet in 1951 when the bill faced strong conservative resistance.",
  "On October 14, 1956, at Deekshabhoomi in Nagpur, Ambedkar embraced Buddhism along with hundreds of thousands of his followers, advocating a rational and egalitarian path free from caste divisions.",
  "Just weeks after completing his monumental work The Buddha and His Dhamma, Dr. B.R. Ambedkar passed away on December 6, 1956, in New Delhi, leaving the nation in profound grief.",
  "In 1990, the Government of India posthumously honored him with the Bharat Ratna, the country's highest civilian award, in recognition of his unparalleled service to the nation.",
  "From a child forced to sit outside the classroom to the chief architect of India's supreme law, Babasaheb Ambedkar proved that knowledge and courage can triumph over centuries of injustice.",
  "Decades after his passing, his legacy lives on in every article of the Indian Constitution, inspiring generations to build a truly equal, just, and humane society."
].join(" ");
const apjAbdulKalamHindiParagraph = [
  "डॉ. अवुल पकिर जैनुलाब्दीन अब्दुल कलाम, जिन्हें पूरे भारत और दुनिया में मिसाइल मैन ऑफ इंडिया और जनता के राष्ट्रपति के रूप में प्यार से याद किया जाता है, एक दूरदर्शी एयरोस्पेस वैज्ञानिक, समर्पित शिक्षक और प्रेरक राजनेता थे।",
  "15 अक्टूबर 1931 को तमिलनाडु के द्वीप शहर रामेश्वरम में एक साधारण नाव मालिक के परिवार में जन्मे कलाम ने अपनी कड़ी मेहनत, जिज्ञासा और दृढ़ता के बल पर देश के सर्वोच्च संवैधानिक पद को सुशोभित किया।",
  "बचपन में आर्थिक कठिनाइयों का सामना करने और परिवार की आय में मदद करने के लिए अखबार बेचने के बावजूद, सीखने के प्रति उनके जुनून और उड़ान के प्रति आकर्षण ने उनके असाधारण भाग्य को आकार दिया।",
  "दुनिया भर में अपने चांदी जैसे सफेद बालों, सौम्य मुस्कान और सादगी भरी जीवनशैली से पहचाने जाने वाले डॉ. कलाम सत्यनिष्ठा, विनम्रता और वैज्ञानिक उत्कृष्टता के एक अमर प्रतीक बन गए।",
  "भारत के स्वदेशी अंतरिक्ष और मिसाइल कार्यक्रमों का नेतृत्व करने से लेकर लाखों युवा छात्रों के मन को प्रज्वलित करने तक, उनका जीवन आशा और राष्ट्रीय गौरव का एक प्रकाश स्तंभ बना हुआ है।",
  "उनके लेख, भाषण और विकसित भारत का उनका दृष्टिकोण आने वाली पीढ़ियों को बड़े सपने देखने और राष्ट्रीय प्रगति की दिशा में निरंतर काम करने के लिए प्रेरित करते हैं।",
  "कलाम की शैक्षणिक और वैज्ञानिक यात्रा तिरुचिरापल्ली के सेंट जोसेफ कॉलेज से भौतिकी में स्नातक की डिग्री के साथ शुरू हुई, जिसके बाद उन्होंने मद्रास इंस्टीट्यूट ऑफ टेक्नोलॉजी से एयरोस्पेस इंजीनियरिंग में विशेष अध्ययन किया।",
  "स्नातक होने के बाद, वे 1958 में रक्षा अनुसंधान एवं विकास संगठन (डीआरडीओ) में शामिल हुए और बाद में 1969 में भारतीय अंतरिक्ष अनुसंधान संगठन (इसरो) चले गए।",
  "इसरो में उन्होंने भारत के पहले स्वदेशी उपग्रह प्रक्षेपण यान (एसएलवी-तृतीय) के परियोजना निदेशक के रूप में कार्य किया, जिसने जुलाई 1980 में रोहिणी उपग्रह को पृथ्वी की निकट कक्षा में सफलतापूर्वक स्थापित कर भारत को अंतरिक्ष शक्ति संपन्न देशों के विशिष्ट समूह में शामिल कर दिया।",
  "1980 के दशक की शुरुआत में डीआरडीओ लौटकर, कलाम ने एकीकृत निर्देशित मिसाइल विकास कार्यक्रम का नेतृत्व किया और अग्नि तथा पृथ्वी जैसी सामरिक मिसाइलों के विकास का मार्ग प्रशस्त किया।",
  "उनके ऐतिहासिक योगदानों ने उन्हें मिसाइल मैन ऑफ इंडिया की उपाधि दिलाई और देश की रक्षा आत्मनिर्भरता को मजबूत किया।",
  "मई 1998 में, डॉ. कलाम ने पोखरण-द्वितीय परमाणु परीक्षणों के दौरान प्रधानमंत्री के मुख्य वैज्ञानिक सलाहकार के रूप में महत्वपूर्ण वैज्ञानिक और संगठनात्मक भूमिका निभाई, जिससे भारत एक परमाणु हथियार संपन्न राष्ट्र के रूप में स्थापित हुआ।",
  "विज्ञान और राष्ट्रीय सुरक्षा के प्रति उनकी अद्वितीय सेवाओं के सम्मान में, उन्हें 1981 में पद्म भूषण, 1990 में पद्म विभूषण और 1997 में देश के सर्वोच्च नागरिक सम्मान भारत रत्न से सम्मानित किया गया।",
  "जुलाई 2002 में, डॉ. कलाम को सभी राजनीतिक दलों के भारी समर्थन के साथ भारत के 11वें राष्ट्रपति के रूप में चुना गया।",
  "2002 से 2007 तक अपने राष्ट्रपति कार्यकाल के दौरान, उन्होंने राष्ट्रपति भवन को आम नागरिकों के लिए एक खुले और सुलभ संस्थान में बदल दिया, जिससे उन्हें जनता के राष्ट्रपति के रूप में अपार स्नेह मिला।",
  "देश के सर्वोच्च पद पर रहते हुए भी, वे युवाओं से गहराई से जुड़े रहे और नवाचार, नैतिक मूल्यों तथा वैज्ञानिक जिज्ञासा को प्रोत्साहित करने के लिए पूरे भारत के लाखों छात्रों से संवाद किया।",
  "विंग्स ऑफ फायर, इग्नाइटेड माइंड्स और इंडिया 2020 जैसी अपनी सर्वाधिक बिकने वाली पुस्तकों के माध्यम से उन्होंने भारत को एक ज्ञान महाशक्ति और आत्मनिर्भर विकसित राष्ट्र बनाने का स्पष्ट रोडमैप प्रस्तुत किया।",
  "उन्होंने प्रसिद्ध रूप से सिखाया था कि सपना वह नहीं है जो आप सोते समय देखते हैं, बल्कि सपना वह है जो आपको सोने नहीं देता।",
  "अपना राष्ट्रपति कार्यकाल पूरा करने के बाद, डॉ. कलाम अपने पहले प्रेम अर्थात शिक्षण की ओर लौट आए और आईआईएम शिलांग, आईआईएम अहमदाबाद तथा आईआईएससी बैंगलोर जैसे प्रमुख संस्थानों में छात्रों का मार्गदर्शन किया।",
  "27 जुलाई 2015 को, अपना सबसे प्रिय कार्य करते हुए अर्थात आईआईएम शिलांग में छात्रों को रहने योग्य ग्रह बनाने विषय पर व्याख्यान देते समय डॉ. कलाम को दिल का गंभीर दौरा पड़ा और 83 वर्ष की आयु में उनका निधन हो गया।",
  "उनके निधन से पूरा देश गहरे शोक में डूब गया और हर क्षेत्र, धर्म तथा पीढ़ी के लोग एक सच्चे भारत रत्न को श्रद्धांजलि देने के लिए एकजुट हो गए।",
  "रामेश्वरम के तटों पर समुद्री पक्षियों को उड़ते देखने वाले एक छोटे बालक से लेकर भारत के सबसे प्रिय वैज्ञानिक-राष्ट्रपति बनने तक, डॉ. ए.पी.जे. अब्दुल कलाम ने यह सिद्ध कर दिया कि साधारण शुरुआत महानता हासिल करने में कोई बाधा नहीं है।",
  "आने वाले दशकों तक, उनका जीवन प्रत्येक नागरिक को यह याद दिलाता रहेगा कि समर्पण, सादगी और ज्ञान एक व्यक्ति और पूरे राष्ट्र दोनों को ऊंचाइयों तक ले जा सकते हैं।"
].join(" ");
const apjAbdulKalamEnglishParagraph = [
  "Dr. Avul Pakir Jainulabdeen Abdul Kalam, fondly remembered across India and the world as the Missile Man of India and the People's President, was a visionary aerospace scientist, dedicated teacher, and inspiring statesman.",
  "Born on October 15, 1931, in the island town of Rameswaram, Tamil Nadu, into a humble boat-owner's family, Kalam rose through sheer hard work, curiosity, and perseverance to occupy the highest constitutional office in the country.",
  "Despite financial hardships in his childhood, including selling newspapers to support his family's income, his passion for learning and fascination with flight shaped his extraordinary destiny.",
  "Recognized globally by his silver hair, warm smile, and simple lifestyle, Dr. Kalam became an enduring symbol of integrity, humility, and scientific excellence.",
  "From pioneering India's indigenous space and missile programs to igniting the minds of millions of young students, his life remains a beacon of hope and national pride.",
  "His writings, speeches, and vision for a developed India continue to inspire generations to dream big and work relentlessly toward national progress.",
  "Kalam's academic and scientific journey began with a degree in physics from Saint Joseph's College in Tiruchirappalli, followed by specialized studies in aerospace engineering at the Madras Institute of Technology.",
  "After graduating, he joined the Defence Research and Development Organisation (DRDO) in 1958 and later moved to the Indian Space Research Organisation (ISRO) in 1969.",
  "At ISRO, he served as the Project Director of India's first indigenous Satellite Launch Vehicle (SLV-III), which successfully deployed the Rohini satellite into near-Earth orbit in July 1980, placing India in an exclusive club of space-faring nations.",
  "Returning to DRDO in the early 1980s, Kalam spearheaded the Integrated Guided Missile Development Programme, leading the development of strategic missiles such as Agni and Prithvi.",
  "His monumental contributions earned him the title of the Missile Man of India and solidified the nation's defense self-reliance.",
  "In May 1998, Dr. Kalam played a pivotal scientific and organizational role as Chief Scientific Adviser to the Prime Minister during the Pokhran-II nuclear tests, establishing India as a nuclear-weapon state.",
  "In recognition of his unmatched service to science and national security, he was honored with the Padma Bhushan in 1981, the Padma Vibhushan in 1990, and India's highest civilian award, the Bharat Ratna, in 1997.",
  "In July 2002, Dr. Kalam was elected as the 11th President of India, receiving overwhelming support from across the political spectrum.",
  "During his presidency from 2002 to 2007, he transformed Rashtrapati Bhavan into an open, accessible institution for ordinary citizens, earning immense affection as the People's President.",
  "Even while holding the highest office in the land, he remained deeply connected to youth, interacting with hundreds of thousands of students across India to encourage innovation, moral values, and scientific curiosity.",
  "Through his bestselling books such as Wings of Fire, Ignited Minds, and India 2020, he articulated a clear roadmap to transform India into a knowledge superpower and a self-reliant developed nation.",
  "He famously taught that a dream is not what you see while sleeping, but something that does not let you sleep.",
  "After completing his presidential term, Dr. Kalam returned to his first love—teaching and mentoring students at premier institutions including IIM Shillong, IIM Ahmedabad, and IISc Bangalore.",
  "On July 27, 2015, while doing what he loved most—delivering a lecture on creating a livable planet to students at IIM Shillong—Dr. Kalam suffered a massive cardiac arrest and passed away at the age of 83.",
  "His demise plunged the entire nation into profound grief, uniting people across every region, religion, and generation in mourning a true Bharat Ratna.",
  "From a young boy watching seagulls soar over the shores of Rameswaram to becoming India's most beloved scientist-president, Dr. A.P.J. Abdul Kalam proved that humble beginnings are no barrier to achieving greatness.",
  "Decades into the future, his life will continue to remind every citizen that dedication, simplicity, and knowledge can elevate both an individual and an entire nation."
].join(" ");
const sbiHindiParagraph = [
  "भारतीय स्टेट बैंक (एसबीआई) केवल एक वित्तीय संस्थान ही नहीं है, बल्कि यह भारत के सामाजिक-आर्थिक ताने-बाने का एक अभिन्न अंग और देश का सबसे बड़ा सार्वजनिक क्षेत्र का बैंक है।",
  "महाराष्ट्र के मुंबई में मुख्यालय वाला एसबीआई एक फॉर्च्यून 500 बहुराष्ट्रीय बैंकिंग और वित्तीय सेवा वैधानिक निकाय है, जो भारत और दुनिया भर में 48 करोड़ से अधिक ग्राहकों को अपनी सेवाएं प्रदान करता है।",
  "22,000 से अधिक शाखाओं, 65,000 एटीएम और 70,000 से अधिक बिजनेस कॉरेस्पोंडेंट आउटलेट्स के विशाल नेटवर्क के साथ, एसबीआई हलचल भरे महानगरों से लेकर सबसे दूरस्थ ग्रामीण गांवों तक अपनी पहुंच रखता है।",
  "सुरक्षा, संरक्षा और सुलभता के प्रतीक अपने प्रसिद्ध कीहोल लोगो से पहचाने जाने वाले एसबीआई ने गर्व से प्रत्येक भारतीय का बैंकर होने की उपाधि अर्जित की है।",
  "भारतीय स्टेट बैंक का इतिहास दो शताब्दियों से भी अधिक पुराना है, जो इसे भारतीय उपमहाद्वीप का सबसे पुराना वाणिज्यिक बैंक बनाता है।",
  "इसकी जड़ें 2 जून 1806 को बैंक ऑफ कलकत्ता की स्थापना से जुड़ी हैं, जिसका नाम बाद में 1809 में बदलकर बैंक ऑफ बंगाल कर दिया गया।",
  "1840 में स्थापित बैंक ऑफ बॉम्बे और 1843 में स्थापित बैंक ऑफ मद्रास के साथ, इन तीनों प्रेसीडेंसी बैंकों ने दशकों तक स्वतंत्र रूप से कार्य किया।",
  "27 जनवरी 1921 को ब्रिटिश सरकार ने तीनों प्रेसीडेंसी बैंकों का विलय कर इंपीरियल बैंक ऑफ इंडिया की स्थापना की, जिसने 1935 में भारतीय रिजर्व बैंक की स्थापना होने तक एक अर्ध-केंद्रीय बैंक के रूप में कार्य किया।",
  "भारत की स्वतंत्रता के बाद, ग्रामीण और अर्ध-शहरी क्षेत्रों में बैंकिंग सुविधाओं का विस्तार करने के लिए भारत सरकार ने मई 1955 में भारतीय स्टेट बैंक अधिनियम पारित किया।",
  "1 जुलाई 1955 को इंपीरियल बैंक ऑफ इंडिया का राष्ट्रीयकरण किया गया, जिससे आधुनिक भारतीय स्टेट बैंक का जन्म हुआ।",
  "1 अप्रैल 2017 को एक ऐतिहासिक एकीकरण कदम के तहत, भारत सरकार ने पांच सहयोगी बैंकों और भारतीय महिला बैंक का एसबीआई में विलय कर दिया, जिससे यह संपत्ति के मामले में दुनिया के शीर्ष 50 सबसे बड़े बैंकों की श्रेणी में शामिल हो गया।",
  "पारंपरिक वाणिज्यिक बैंकिंग के अलावा, एसबीआई एसबीआई कार्ड्स, एसबीआई लाइफ इंश्योरेंस, एसबीआई जनरल इंश्योरेंस, एसबीआई म्यूचुअल फंड और एसबीआई कैपिटल मार्केट्स जैसी प्रमुख सहायक कंपनियों के माध्यम से एक वित्तीय समूह के रूप में कार्य करता है।",
  "एसबीआई शून्य-शेष जन धन खातों, बचत खातों और गृह ऋण से लेकर कॉर्पोरेट वित्त, कृषि ऋण और अंतर्राष्ट्रीय एनआरआई बैंकिंग तक वित्तीय उत्पादों की एक विस्तृत श्रृंखला प्रदान करता है।",
  "पिछले एक दशक में, भारत की फिनटेक क्रांति का नेतृत्व करने के लिए एसबीआई ने एक व्यापक डिजिटल परिवर्तन किया है।",
  "इसका प्रमुख मोबाइल एप्लिकेशन योनो (यू ओनली नीड वन) दुनिया के सबसे बड़े एकीकृत डिजिटल बैंकिंग और लाइफस्टाइल प्लेटफॉर्म में से एक बनकर उभरा है, जो करोड़ों उपयोगकर्ताओं को सेवा प्रदान करता है।",
  "इसके अलावा, एसबीआई भारत के यूनिफाइड पेमेंट्स इंटरफेस (यूपीआई) पारिस्थितिकी तंत्र पर शीर्ष प्रेषक बैंकों में लगातार शामिल रहता है और हर महीने अरबों रीयल-टाइम डिजिटल लेनदेन संसाधित करता है।",
  "केवल लाभ कमाने वाले निजी बैंकों के विपरीत, एसबीआई उन स्थानों पर भारतीय रिजर्व बैंक के आधिकारिक एजेंट के रूप में कार्य करके राष्ट्र-निर्माण में महत्वपूर्ण भूमिका निभाता है जहां केंद्रीय बैंक की कोई शाखा नहीं है।",
  "यह सरकारी कर एकत्र करता है, पेंशन वितरित करता है, और प्रधानमंत्री जन धन योजना, मुद्रा योजना तथा अटल पेंशन योजना जैसी प्रमुख सरकारी कल्याणकारी योजनाओं के प्राथमिक कार्यान्वयनकर्ता के रूप में कार्य करता है।",
  "एसबीआई फाउंडेशन के माध्यम से, बैंक ग्रामीण स्वास्थ्य सेवा, शिक्षा, आजीविका सृजन और पर्यावरणीय स्थिरता पर केंद्रित कॉर्पोरेट सामाजिक उत्तरदायित्व पहलों में भी भारी निवेश करता है।",
  "दो शताब्दियों से अधिक के जनविश्वास को आधुनिक तकनीकी नवाचार के साथ जोड़कर, भारतीय स्टेट बैंक लाखों नागरिकों को सशक्त बनाना और वित्तीय समृद्धि की ओर भारत की यात्रा को गति देना जारी रखे हुए है।"
].join(" ");
const sbiEnglishParagraph = [
  "The State Bank of India (SBI) is not merely a financial institution; it is an integral part of India's socio-economic fabric and the largest public sector bank in the country.",
  "Headquartered in Mumbai, Maharashtra, SBI is a Fortune 500 multinational banking and financial services statutory body serving over 480 million customers across India and the globe.",
  "With an expansive network of more than 22,000 branches, 65,000 ATMs, and over 70,000 Business Correspondent outlets, SBI reaches from bustling metropolitan cities to the most remote rural villages.",
  "Widely recognized by its iconic keyhole logo symbolizing safety, security, and accessibility, SBI has rightfully earned the title of The Banker to Every Indian.",
  "The origins of the State Bank of India span over two centuries, making it the oldest commercial bank in the Indian subcontinent.",
  "Its roots trace back to June 2, 1806, with the establishment of the Bank of Calcutta, which was later renamed the Bank of Bengal in 1809.",
  "Alongside the Bank of Bombay established in 1840 and the Bank of Madras established in 1843, these three Presidency Banks operated independently for decades.",
  "On January 27, 1921, the British government amalgamated the three Presidency Banks to form the Imperial Bank of India, which functioned as a quasi-central bank until the Reserve Bank of India was founded in 1935.",
  "Following India's independence, the Government of India passed the State Bank of India Act in May 1955 to extend banking facilities into rural and semi-urban regions.",
  "On July 1, 1955, the Imperial Bank of India was nationalized, giving birth to the modern State Bank of India.",
  "In a historic consolidation move on April 1, 2017, the Government of India merged five associate banks and the Bharatiya Mahila Bank into SBI, propelling it into the ranks of the top 50 largest banks globally by assets.",
  "Beyond traditional commercial banking, SBI operates as a financial conglomerate through leading subsidiaries such as SBI Cards, SBI Life Insurance, SBI General Insurance, SBI Mutual Fund, and SBI Capital Markets.",
  "SBI offers a comprehensive portfolio of financial products ranging from zero-balance Jan Dhan accounts, savings accounts, and home loans to corporate finance, agricultural credit, and international NRI banking.",
  "Over the past decade, SBI has undergone a massive digital transformation to lead India's fintech revolution.",
  "Its flagship mobile application, YONO (You Only Need One), has emerged as one of the world's largest integrated digital banking and lifestyle platforms, serving tens of millions of users.",
  "Furthermore, SBI consistently ranks among the top remitter banks on India's Unified Payments Interface (UPI) ecosystem, processing billions of real-time digital transactions every month.",
  "Unlike purely profit-driven private banks, SBI plays a vital role in nation-building by acting as the official agent of the Reserve Bank of India in places where the central bank has no branches.",
  "It collects government taxes, disburses pensions, and serves as the primary executor of flagship government welfare schemes such as the Pradhan Mantri Jan Dhan Yojana, MUDRA Yojana, and Atal Pension Yojana.",
  "Through the SBI Foundation, the bank also invests heavily in corporate social responsibility initiatives focused on rural healthcare, education, livelihood creation, and environmental sustainability.",
  "By blending over two centuries of public trust with modern technological innovation, the State Bank of India continues to empower millions of citizens and drive India's journey toward financial prosperity."
].join(" ");
const gangaRiverHindiParagraph = [
  "गंगा नदी, जिसे पूरे भारत में माँ गंगा के रूप में पूजा जाता है, न केवल देश की सबसे लंबी और सबसे पवित्र नदी है, बल्कि यह भारतीय सभ्यता, संस्कृति और अर्थव्यवस्था की जीवनरेखा भी है।",
  "उत्तराखंड के हिमालय में स्थित गंगोत्री ग्लेशियर के गोमुख से भागीरथी के रूप में निकलने वाली यह नदी देवप्रयाग में अलकनंदा से मिलकर औपचारिक रूप से गंगा नाम धारण करती है।",
  "उत्तराखंड, उत्तर प्रदेश, बिहार, झारखंड और पश्चिम बंगाल के उपजाऊ उत्तरी मैदानों से होते हुए 2,525 किलोमीटर से अधिक की यात्रा तय करके यह अंततः बंगाल की खाड़ी में गिरती है और विश्व का सबसे बड़ा डेल्टा सुंदरबन बनाती है।",
  "हजारों वर्षों से गंगा के मैदानों ने महान साम्राज्यों, वाराणसी, प्रयागराज, हरिद्वार और पटना जैसे प्राचीन नगरों तथा एक समृद्ध आध्यात्मिक विरासत का पोषण किया है।",
  "भारतीय परंपरा में इस नदी को एक देवी के रूप में पूजा जाता है, जिसका पवित्र जल आत्मा को शुद्ध करता है और जीवन को पोषित करता है।",
  "अपने अपार आध्यात्मिक महत्व के अलावा, गंगा भारत की 40 प्रतिशत से अधिक आबादी का भरण-पोषण करती है, जिससे इसका बेसिन पृथ्वी के सबसे घनी आबादी वाले और कृषि की दृष्टि से सर्वाधिक उपजाऊ क्षेत्रों में से एक बन जाता है।",
  "इसकी पोषक तत्वों से भरपूर जलोढ़ मिट्टी धान, गेहूं, गन्ना, दालों और तिलहन जैसी प्रमुख फसलों की खेती को संभव बनाती है, जो भारत की खाद्य सुरक्षा की रीढ़ है।",
  "गंगा और इसकी प्रमुख सहायक नदियां, जिनमें यमुना, घाघरा, गंडक, कोसी और सोन शामिल हैं, सिंचाई, पेयजल, जलविद्युत उत्पादन और अंतर्देशीय नौवहन के लिए आवश्यक जल प्रदान करती हैं।",
  "गंगा का पारिस्थितिकी तंत्र दुर्लभ और संकटग्रस्त वन्यजीवों का भी घर है, जिनमें सबसे प्रमुख गंगा डॉल्फिन है, जिसे भारत का राष्ट्रीय जलीय जीव घोषित किया गया है।",
  "हालांकि, तेजी से बढ़ते शहरीकरण, अशोधित औद्योगिक कचरे, कृषि रसायनों और वनों की कटाई ने नदी के स्वास्थ्य और जैव विविधता के लिए गंभीर पर्यावरणीय खतरे पैदा कर दिए हैं।",
  "इसके पारिस्थितिक संतुलन और स्वच्छता को बहाल करने के लिए भारत सरकार ने नमामि गंगे कार्यक्रम शुरू किया है, जो सीवेज उपचार, रिवरफ्रंट विकास और जन जागरूकता पर केंद्रित है।",
  "गंगा की रक्षा करना केवल एक पर्यावरणीय कर्तव्य ही नहीं है, बल्कि भारत की सांस्कृतिक आत्मा को संरक्षित रखने और आने वाली पीढ़ियों के लिए सतत समृद्धि सुनिश्चित करने की एक सामूहिक जिम्मेदारी है।"
].join(" ");
const gangaRiverEnglishParagraph = [
  "The Ganga River, revered across India as Maa Ganga, is not merely the longest and most sacred river in the country, but also the lifeblood of Indian civilization, culture, and economy.",
  "Originating from the Gangotri Glacier at Gaumukh in the Uttarakhand Himalayas as the Bhagirathi, the river merges with the Alaknanda at Devprayag to formally take the name Ganga.",
  "Flowing over 2,525 kilometers across the fertile northern plains of India through Uttarakhand, Uttar Pradesh, Bihar, Jharkhand, and West Bengal, it finally empties into the Bay of Bengal, forming the world's largest delta, the Sundarbans.",
  "For thousands of years, the Ganga basin has nourished great empires, ancient cities like Varanasi, Prayagraj, Haridwar, and Patna, and a rich spiritual heritage.",
  "In Hindu tradition, the river is worshipped as a goddess whose sacred waters purify the soul and sustain life from birth to salvation.",
  "Beyond its immense spiritual significance, the Ganga supports over 40 percent of India's population, making its basin one of the most densely populated and agriculturally productive regions on Earth.",
  "Its nutrient-rich alluvial soil sustains the cultivation of vital crops such as rice, wheat, sugarcane, lentils, and oilseeds, forming the backbone of India's food security.",
  "The river and its major tributaries, including the Yamuna, Ghaghara, Gandak, Kosi, and Son, provide essential water for irrigation, drinking, hydroelectric power generation, and inland navigation.",
  "The Ganga ecosystem is also home to rare and endangered wildlife, most notably the Gangetic River Dolphin, which has been declared the National Aquatic Animal of India.",
  "However, rapid urbanization, untreated industrial effluents, agricultural runoff, and deforestation have posed severe environmental threats to the river's health and biodiversity.",
  "To restore its ecological balance and cleanliness, the Government of India launched the flagship Namami Gange Programme, focusing on sewage treatment, riverfront development, and public awareness.",
  "Protecting the Ganga is not just an environmental duty, but a collective responsibility to preserve India's cultural soul and ensure sustainable prosperity for future generations."
].join(" ");
const environmentHindiParagraph = [
  "पर्यावरण में पृथ्वी पर प्राकृतिक रूप से पाए जाने वाले सभी सजीव और निर्जीव तत्व शामिल हैं, जो जीवन का एक नाजुक संतुलन बनाते हैं और प्रत्येक जीव का पोषण करते हैं।",
  "इसमें वह हवा जिसमें हम सांस लेते हैं, वह पानी जो हम पीते हैं, वह उपजाऊ मिट्टी जो हमारा भोजन उगाती है, तथा वनों, महासागरों और पर्वतों के विविध पारिस्थितिकी तंत्र शामिल हैं।",
  "सदियों तक मानव सभ्यताओं ने ऋतु चक्रों और प्राकृतिक संसाधनों का सम्मान करते हुए प्रकृति के साथ सामंजस्य बिठाकर जीवन व्यतीत किया।",
  "हालांकि, तीव्र औद्योगीकरण, अंधाधुंध वनों की कटाई और जीवाश्म ईंधन के अत्यधिक उपयोग ने इस पारिस्थितिक संतुलन को गंभीर रूप से बिगाड़ दिया है।",
  "जलवायु परिवर्तन, ग्लोबल वार्मिंग, पिघलते ग्लेशियर और जैव विविधता का ह्रास इस बात की तत्काल चेतावनी हैं कि हमारी पृथ्वी अत्यधिक दबाव में है।",
  "पर्यावरण की रक्षा करना अब केवल एक विकल्प नहीं, बल्कि आने वाली पीढ़ियों के अस्तित्व के लिए एक परम आवश्यकता बन गया है।",
  "नवीकरणीय ऊर्जा को अपनाना, जल संरक्षण करना, वृक्षारोपण करना और प्लास्टिक कचरे को कम करना ऐसे सरल लेकिन प्रभावशाली कदम हैं जिन्हें प्रत्येक नागरिक उठा सकता है।",
  "जब हम प्रकृति की रक्षा करते हैं, तो हम अंततः इस ग्रह पर अपने स्वयं के स्वास्थ्य, समृद्धि और भविष्य की रक्षा करते हैं।"
].join(" ");
const environmentEnglishParagraph = [
  "The environment encompasses all living and non-living things occurring naturally on Earth, forming a delicate web of life that sustains every organism.",
  "It includes the air we breathe, the water we drink, the fertile soil that grows our food, and the diverse ecosystems of forests, oceans, and mountains.",
  "For centuries, human civilizations lived in harmony with nature, respecting seasonal cycles and natural resources.",
  "However, rapid industrialization, unchecked deforestation, and excessive consumption of fossil fuels have severely disrupted this ecological balance.",
  "Climate change, global warming, melting glaciers, and loss of biodiversity are urgent warning signs that our planet is under immense stress.",
  "Protecting the environment is no longer a choice but an absolute necessity for the survival of future generations.",
  "Adopting renewable energy, conserving water, planting trees, and reducing plastic waste are simple yet powerful steps every citizen can take.",
  "When we protect nature, we ultimately protect our own health, prosperity, and future on this planet."
].join(" ");
const pollutionHindiParagraph = [
  "प्रदूषण का अर्थ प्राकृतिक पर्यावरण में हानिकारक दूषित पदार्थों के प्रवेश से है, जो हवा, पानी और भूमि में प्रतिकूल परिवर्तन लाता है।",
  "वाहनों के धुएं, कारखानों के उत्सर्जन और पराली जलाने से होने वाला वायु प्रदूषण प्रमुख शहरों में गंभीर श्वसन रोगों और घने कोहरे को जन्म देता है।",
  "जल प्रदूषण तब होता है जब अशोधित औद्योगिक कचरा, सीवेज और कृषि कीटनाशक नदियों तथा झीलों में बहा दिए जाते हैं, जिससे जलीय जीवन और पेयजल स्रोत विषाक्त हो जाते हैं।",
  "रासायनिक उर्वरकों के अत्यधिक उपयोग और प्लास्टिक कचरे के कारण होने वाला मृदा प्रदूषण कृषि उत्पादकता को नष्ट कर देता है।",
  "इसके अतिरिक्त, यातायात और निर्माण कार्यों से होने वाला ध्वनि प्रदूषण मानवीय शांति को भंग करता है और वन्यजीवों को नुकसान पहुंचाता है।",
  "प्रदूषण से निपटने के लिए सख्त पर्यावरणीय कानूनों, स्वच्छ तकनीकों, कुशल अपशिष्ट प्रबंधन और सक्रिय जनभागीदारी की आवश्यकता है।",
  "सार्वजनिक परिवहन का उपयोग करके, कचरे का पुनर्चक्रण करके और सिंगल-यूज प्लास्टिक से बचकर प्रत्येक व्यक्ति एक स्वच्छ और स्वस्थ दुनिया के निर्माण में निर्णायक भूमिका निभा सकता है।"
].join(" ");
const pollutionEnglishParagraph = [
  "Pollution refers to the introduction of harmful contaminants into the natural environment, causing adverse changes to air, water, and land.",
  "Air pollution, driven by vehicle emissions, factory smoke, and crop burning, leads to severe respiratory illnesses and thick smog across major cities.",
  "Water pollution occurs when untreated industrial waste, sewage, and agricultural pesticides are dumped into rivers and lakes, poisoning aquatic life and drinking water sources.",
  "Soil pollution degrades agricultural productivity through excessive chemical fertilizers and non-biodegradable plastic waste.",
  "Additionally, noise pollution from traffic and construction disrupts human peace and harms urban wildlife.",
  "Combating pollution requires strict environmental regulations, cleaner technologies, efficient waste management, and active public participation.",
  "By choosing public transport, recycling waste, and avoiding single-use plastics, individuals can play a decisive role in creating a cleaner and healthier world."
].join(" ");
const himalayasHindiParagraph = [
  "हिमालय, जिसका अर्थ बर्फ का घर है, पृथ्वी की सबसे ऊंची और सबसे युवा वलित पर्वत श्रृंखला है, जो उत्तरी भारत में 2,400 किलोमीटर से अधिक क्षेत्र में फैली हुई है।",
  "माउंट एवरेस्ट और कंचनजंगा सहित दुनिया की सबसे ऊंची चोटियों का घर, यह भव्य पर्वत प्रणाली भारतीय उपमहाद्वीप और तिब्बती पठार के बीच एक प्राकृतिक भौगोलिक अवरोध के रूप में कार्य करती है।",
  "हिमालय एशिया के जल स्तंभ के रूप में कार्य करता है, जिसमें हजारों ग्लेशियर स्थित हैं जो गंगा, सिंधु और ब्रह्मपुत्र जैसी सदानीरा नदी प्रणालियों को जल प्रदान करते हैं।",
  "जलवायु की दृष्टि से, ये ऊंचे पर्वत भारत को मध्य एशिया की बर्फीली हवाओं से बचाते हैं और मानसूनी बादलों को रोककर उत्तरी मैदानों में जीवनदायिनी वर्षा कराते हैं।",
  "दुर्लभ औषधीय जड़ी-बूटियों, अल्पाइन वनों और हिम तेंदुए तथा लाल पांडा जैसे अद्वितीय वन्यजीवों से समृद्ध यह क्षेत्र एक वैश्विक जैव विविधता केंद्र है।",
  "भारतीय संस्कृति और आध्यात्मिकता में हिमालय का गहरा पवित्र महत्व है, जहां बद्रीनाथ, केदारनाथ और अमरनाथ जैसे पूजनीय तीर्थ स्थल स्थित हैं।",
  "आज, नाजुक हिमालयी पारिस्थितिकी तंत्र जलवायु परिवर्तन, अनियोजित निर्माण और ग्लेशियरों के पिघलने से बढ़ते खतरों का सामना कर रहे हैं, जिससे इनका सतत संरक्षण एक तत्काल राष्ट्रीय प्राथमिकता बन गया है।"
].join(" ");
const himalayasEnglishParagraph = [
  "The Himalayas, meaning the Abode of Snow, form the highest and youngest fold mountain range on Earth, stretching over 2,400 kilometers across northern India.",
  "Home to the world's tallest peaks, including Mount Everest and Kanchenjunga, this majestic mountain system acts as a natural geographic barrier between the Indian subcontinent and the Tibetan Plateau.",
  "The Himalayas serve as the Water Tower of Asia, housing thousands of glaciers that feed perennial river systems like the Ganga, Indus, and Brahmaputra.",
  "Climatically, these towering mountains shield India from freezing Central Asian winds while trapping monsoon clouds to bring life-giving rainfall across the northern plains.",
  "Rich in rare medicinal herbs, alpine forests, and unique wildlife such as the snow leopard and red panda, the region is a global biodiversity hotspot.",
  "In Indian culture and spirituality, the Himalayas hold deep sacred significance, dotted with revered pilgrimage sites like Badrinath, Kedarnath, and Amarnath.",
  "Today, fragile Himalayan ecosystems face growing threats from climate change, unplanned construction, and glacial melting, making sustainable conservation an urgent national priority."
].join(" ");
const indianConstitutionHindiParagraph = [
  "भारत का संविधान देश का सर्वोच्च कानून है और दुनिया के किसी भी संप्रभु राष्ट्र का सबसे लंबा लिखित संविधान है।",
  "प्रारूप समिति के अध्यक्ष के रूप में डॉ. बी.आर. अंबेडकर के नेतृत्व में संविधान सभा द्वारा तैयार किए गए इस संविधान को 26 नवंबर 1949 को अपनाया गया और 26 जनवरी 1950 को पूर्ण रूप से लागू किया गया।",
  "इसकी प्रस्तावना भारत को एक संप्रभु, समाजवादी, धर्मनिरपेक्ष, लोकतांत्रिक गणराज्य घोषित करती है, जो सभी नागरिकों के लिए न्याय, स्वतंत्रता, समानता और बंधुत्व सुनिश्चित करने के लिए प्रतिबद्ध है।",
  "संविधान मनमानी सरकारी कार्रवाई के खिलाफ व्यक्तिगत स्वतंत्रता की रक्षा के लिए छह मौलिक अधिकारों की गारंटी देता है, साथ ही नागरिकों को उनके नैतिक दायित्वों की याद दिलाने के लिए मौलिक कर्तव्यों को भी निर्धारित करता है।",
  "इसमें सामाजिक और आर्थिक न्याय पर आधारित एक कल्याणकारी राज्य के निर्माण में सरकार का मार्गदर्शन करने के लिए राज्य के नीति निर्देशक तत्व भी शामिल हैं।",
  "एक स्वतंत्र न्यायपालिका, संसदीय शासन प्रणाली और संघीय ढांचे की स्थापना करके, यह शक्तियों का संतुलित वितरण सुनिश्चित करता है।",
  "सात दशकों से अधिक समय बीत जाने के बाद भी, भारतीय संविधान एक जीवंत दस्तावेज बना हुआ है जो लोकतंत्र की रक्षा करता है और कानून के शासन के तहत एक विविधतापूर्ण राष्ट्र को एकजुट रखता है।"
].join(" ");
const indianConstitutionEnglishParagraph = [
  "The Constitution of India is the supreme law of the land and the longest written constitution of any sovereign nation in the world.",
  "Drafted by the Constituent Assembly under the leadership of Dr. B.R. Ambedkar as Chairman of the Drafting Committee, it was adopted on November 26, 1949, and came into full effect on January 26, 1950.",
  "Its Preamble declares India to be a Sovereign, Socialist, Secular, Democratic Republic committed to securing justice, liberty, equality, and fraternity for all citizens.",
  "The Constitution guarantees six Fundamental Rights to protect individual freedom against arbitrary state action, while outlining Fundamental Duties to remind citizens of their moral obligations.",
  "It also includes Directive Principles of State Policy to guide the government in building a welfare state based on social and economic justice.",
  "By establishing an independent judiciary, a parliamentary system of government, and a federal structure, it ensures a balanced distribution of power.",
  "Even after more than seven decades, the Indian Constitution remains a living document that safeguards democracy and unites a diverse nation under the rule of law."
].join(" ");
const computerHindiParagraph = [
  "कंप्यूटर मानव इतिहास के सबसे क्रांतिकारी आविष्कारों में से एक है, जिसने हमारे काम करने, संवाद करने, सीखने और जटिल समस्याओं को हल करने के तरीके को मौलिक रूप से बदल दिया है।",
  "मूल रूप से बीसवीं सदी के मध्य में विशाल यांत्रिक और इलेक्ट्रॉनिक गणना मशीनों के रूप में डिजाइन किए गए कंप्यूटर आज ऐसे कॉम्पैक्ट और उच्च गति वाले उपकरणों में विकसित हो गए हैं जो प्रति सेकंड अरबों निर्देशों को संसाधित करने में सक्षम हैं।",
  "मूल रूप से एक कंप्यूटर हार्डवेयर घटकों जैसे सेंट्रल प्रोसेसिंग यूनिट, मेमोरी, स्टोरेज ड्राइव और इनपुट-आउटपुट उपकरणों तथा इसके संचालन को निर्देशित करने वाले सॉफ्टवेयर प्रोग्रामों के सहज संयोजन से काम करता है।",
  "आधुनिक युग में कंप्यूटर दुनिया भर के लगभग हर उद्योग की अदृश्य रीढ़ बन चुके हैं।",
  "शिक्षा के क्षेत्र में कंप्यूटर छात्रों और शोधकर्ताओं को दुनिया के किसी भी कोने से डिजिटल पुस्तकालयों, इंटरैक्टिव सिमुलेशन और ऑनलाइन पाठ्यक्रमों तक त्वरित पहुंच प्रदान करते हैं।",
  "स्वास्थ्य सेवा में उन्नत कंप्यूटर प्रणालियां डॉक्टरों को बीमारियों का सटीक निदान करने, रोगियों के रिकॉर्ड प्रबंधित करने, रोबोटिक सर्जरी करने और चिकित्सा अनुसंधान में तेजी लाने में सहायता करती हैं।",
  "बैंकिंग और वित्तीय क्षेत्र लाखों दैनिक लेनदेन को संसाधित करने, शेयर बाजारों का प्रबंधन करने और डिजिटल भुगतान पारिस्थितिकी तंत्र को संचालित करने के लिए पूरी तरह से उच्च-सुरक्षा वाले कंप्यूटर नेटवर्क पर निर्भर है।",
  "इसी प्रकार विज्ञान, इंजीनियरिंग और अंतरिक्ष अन्वेषण में सुपरकंप्यूटर जलवायु पैटर्न का अनुकरण करते हैं, विमानों का डिजाइन तैयार करते हैं और दूर के ग्रहों तक अंतरिक्ष यान का मार्गदर्शन करते हैं।",
  "व्यवसायों और रचनात्मक पेशेवरों के लिए कंप्यूटर ग्राफिक डिजाइन, वीडियो संपादन, सॉफ्टवेयर विकास, डेटा विश्लेषण और वैश्विक ई-कॉमर्स को संभव बनाते हैं।",
  "अपने अपार लाभों के बावजूद कंप्यूटरों पर अत्यधिक निर्भरता ने साइबर सुरक्षा खतरों, डेटा गोपनीयता चिंताओं, डिजिटल लत और गतिहीन जीवनशैली जैसी चुनौतियों को भी जन्म दिया है।",
  "इसलिए इक्कीसवीं सदी में प्रत्येक व्यक्ति के लिए जिम्मेदार डिजिटल आदतों के साथ-साथ कंप्यूटर साक्षरता सीखना अनिवार्य हो गया है।",
  "अध्ययन की मेज पर रखे व्यक्तिगत लैपटॉप से लेकर इंटरनेट को शक्ति प्रदान करने वाले शक्तिशाली क्लाउड सर्वर तक, कंप्यूटर मानवीय क्षमता का विस्तार करना और वैश्विक नवाचार को आगे बढ़ाना जारी रखे हुए है।"
].join(" ");
const computerEnglishParagraph = [
  "The computer is one of the most revolutionary inventions in human history, fundamentally transforming how we work, communicate, learn, and solve complex problems.",
  "Originally designed as massive mechanical and electronic calculating machines in the mid-twentieth century, computers have evolved into compact, high-speed devices capable of processing billions of instructions per second.",
  "At its core, a computer operates through a seamless combination of hardware components—such as the central processing unit, memory, storage drives, and input-output devices—and software programs that direct its operations.",
  "In the modern era, computers form the invisible backbone of virtually every industry across the globe.",
  "In education, computers provide students and researchers with instant access to digital libraries, interactive simulations, and online courses from anywhere in the world.",
  "In healthcare, advanced computer systems assist doctors in diagnosing diseases accurately, managing patient records, performing robotic surgeries, and accelerating medical research.",
  "The banking and financial sector relies entirely on high-security computer networks to process millions of daily transactions, manage stock exchanges, and operate digital payment ecosystems.",
  "Similarly, in science, engineering, and space exploration, supercomputers simulate climate patterns, design aircraft, and guide spacecraft across distant planets.",
  "For businesses and creative professionals, computers enable graphic design, video editing, software development, data analysis, and global e-commerce.",
  "Despite their immense benefits, heavy reliance on computers has also introduced challenges such as cybersecurity threats, data privacy concerns, digital addiction, and sedentary lifestyles.",
  "Therefore, learning computer literacy alongside responsible digital habits has become essential for every individual in the twenty-first century.",
  "From personal laptops on study desks to powerful cloud servers powering the internet, the computer continues to expand human capability and drive global innovation forward."
].join(" ");
const mobileEnglishParagraph = [
  "The mobile phone has evolved from a bulky wireless calling device into an indispensable pocket-sized supercomputer that connects billions of people across the planet.",
  "In just a few decades, smartphones have revolutionized human communication, bringing instant voice calls, video conferencing, text messaging, and social media into the palm of our hands.",
  "Equipped with high-resolution cameras, GPS navigation, biometric sensors, and high-speed internet connectivity, a modern smartphone replaces dozens of standalone tools such as cameras, calculators, maps, music players, and diaries.",
  "In countries like India, affordable smartphones and low-cost mobile data have sparked a massive digital revolution, bridging the divide between urban centers and rural villages.",
  "Today, mobile phones empower citizens to make instant digital payments via UPI, access government welfare services, attend online classes, book travel tickets, and run small businesses directly from their screens.",
  "During emergencies, mobile devices serve as lifelines by providing real-time weather alerts, medical consultations through telemedicine, and immediate contact with emergency services.",
  "For content creators, students, and entrepreneurs, smartphones offer accessible platforms to learn new skills, showcase creativity, and reach global audiences without expensive equipment.",
  "However, the convenience of mobile phones comes with significant drawbacks when used without discipline.",
  "Excessive screen time, constant notifications, and social media comparison can negatively impact sleep quality, concentration, mental health, and face-to-face family relationships.",
  "Additionally, distracted mobile usage while driving poses serious safety hazards, while online scams require users to remain vigilant about digital security.",
  "By practicing mindful screen habits and using mobile technology purposefully, individuals can enjoy its extraordinary power while maintaining a healthy, balanced, and productive real-world life."
].join(" ");
const mobileHindiParagraph = [
  "मोबाइल फोन एक भारी-भरकम वायरलेस कॉलिंग उपकरण से विकसित होकर एक अनिवार्य जेब के आकार के सुपरकंप्यूटर में बदल गया है जो पूरी पृथ्वी पर अरबों लोगों को आपस में जोड़ता है।",
  "केवल कुछ ही दशकों में स्मार्टफोन ने मानवीय संचार में क्रांति ला दी है और त्वरित वॉयस कॉल, वीडियो कॉन्फ्रेंसिंग, टेक्स्ट मैसेजिंग तथा सोशल मीडिया को हमारी हथेली में ला खड़ा किया है।",
  "उच्च-रिजॉल्यूशन कैमरों, जीपीएस नेविगेशन, बायोमेट्रिक सेंसर और उच्च गति की इंटरनेट कनेक्टिविटी से लैस एक आधुनिक स्मार्टफोन कैमरे, कैलकुलेटर, मानचित्र, म्यूजिक प्लेयर और डायरी जैसे दर्जनों अलग-अलग उपकरणों की जगह ले लेता है।",
  "भारत जैसे देशों में किफायती स्मार्टफोन और सस्ते मोबाइल डेटा ने एक विशाल डिजिटल क्रांति को जन्म दिया है, जिससे शहरी केंद्रों और ग्रामीण गांवों के बीच की डिजिटल खाई कम हुई है।",
  "आज मोबाइल फोन नागरिकों को यूपीआई के माध्यम से त्वरित डिजिटल भुगतान करने, सरकारी कल्याणकारी सेवाओं का लाभ उठाने, ऑनलाइन कक्षाओं में भाग लेने, यात्रा टिकट बुक करने और सीधे अपनी स्क्रीन से छोटे व्यवसाय चलाने के लिए सशक्त बनाते हैं।",
  "आपातकालीन स्थितियों के दौरान मोबाइल उपकरण रीयल-टाइम मौसम अलर्ट, टेलीमेडिसिन के माध्यम से चिकित्सा परामर्श और आपातकालीन सेवाओं के साथ तत्काल संपर्क प्रदान करके जीवनरक्षक के रूप में कार्य करते हैं।",
  "कंटेंट क्रिएटर्स, छात्रों और उद्यमियों के लिए स्मार्टफोन बिना किसी महंगे उपकरण के नए कौशल सीखने, रचनात्मकता प्रदर्शित करने और वैश्विक दर्शकों तक पहुंचने के लिए सुलभ मंच प्रदान करते हैं।",
  "हालांकि, बिना अनुशासन के उपयोग किए जाने पर मोबाइल फोन की यह सुविधा कई गंभीर नुकसान भी साथ लाती है।",
  "अत्यधिक स्क्रीन समय, निरंतर नोटिफिकेशन और सोशल मीडिया की तुलना नींद की गुणवत्ता, एकाग्रता, मानसिक स्वास्थ्य और आमने-सामने के पारिवारिक संबंधों पर नकारात्मक प्रभाव डाल सकती है।",
  "इसके अतिरिक्त, वाहन चलाते समय मोबाइल का उपयोग गंभीर सुरक्षा खतरे पैदा करता है, जबकि ऑनलाइन धोखाधड़ी के कारण उपयोगकर्ताओं को डिजिटल सुरक्षा के प्रति सतर्क रहना आवश्यक हो गया है।",
  "सचेत स्क्रीन आदतों का अभ्यास करके और मोबाइल तकनीक का उद्देश्यपूर्ण उपयोग करके व्यक्ति एक स्वस्थ, संतुलित और उत्पादक जीवन बनाए रखते हुए इसकी असाधारण शक्ति का लाभ उठा सकते हैं।"
].join(" ");
const technologyEnglishParagraph = [
  "Technology is the practical application of scientific knowledge to solve human problems, improve efficiency, and enhance the overall quality of life.",
  "Throughout human history, every major leap in civilization—from the invention of the wheel and the printing press to electricity, telecommunications, and the internet—has been driven by technological innovation.",
  "In the twenty-first century, the pace of technological advancement has accelerated exponentially, reshaping societies, economies, and daily routines across the globe.",
  "Modern technologies such as cloud computing, high-speed fiber and 5G networks, the Internet of Things, biotechnology, and renewable energy are transforming how nations grow and operate.",
  "In agriculture, precision farming tools, weather satellites, and automated irrigation systems help farmers increase crop yields while conserving precious water resources.",
  "In transportation, electric vehicles, high-speed rail networks, and smart traffic management systems are making travel cleaner, faster, and safer.",
  "Furthermore, space technology enables accurate weather forecasting, disaster management, global navigation, and deep exploration of the universe.",
  "At the workplace, digital collaboration tools and automation have enabled remote work, global outsourcing, and unprecedented productivity.",
  "Yet, rapid technological change also presents complex ethical and social questions that humanity must address thoughtfully.",
  "Issues such as electronic waste, high energy consumption by data centers, widening digital inequality, and the displacement of traditional jobs require balanced policies and continuous skill development.",
  "Technology itself is a neutral tool whose ultimate impact depends entirely on human wisdom, values, and responsibility.",
  "When guided by sustainability and inclusivity, technology holds the power to eradicate poverty, cure diseases, and build a brighter future for all of humanity."
].join(" ");
const technologyHindiParagraph = [
  "प्रौद्योगिकी मानवीय समस्याओं को हल करने, कार्यक्षमता में सुधार करने और जीवन की समग्र गुणवत्ता को बढ़ाने के लिए वैज्ञानिक ज्ञान का व्यावहारिक अनुप्रयोग है।",
  "संपूर्ण मानव इतिहास में सभ्यता की प्रत्येक बड़ी छलांग, चाहे वह पहिए और प्रिंटिंग प्रेस का आविष्कार हो या बिजली, दूरसंचार और इंटरनेट की खोज, तकनीकी नवाचार द्वारा ही संचालित हुई है।",
  "इक्कीसवीं सदी में तकनीकी प्रगति की गति अत्यंत तीव्र हो गई है, जिसने दुनिया भर के समाजों, अर्थव्यवस्थाओं और दैनिक दिनचर्या को नया आकार दिया है।",
  "क्लाउड कंप्यूटिंग, हाई-स्पीड फाइबर और 5जी नेटवर्क, इंटरनेट ऑफ थिंग्स, जैव प्रौद्योगिकी तथा नवीकरणीय ऊर्जा जैसी आधुनिक प्रौद्योगिकियां राष्ट्रों के विकास और संचालन के तरीके को बदल रही हैं।",
  "कृषि के क्षेत्र में सटीक खेती के उपकरण, मौसम उपग्रह और स्वचालित सिंचाई प्रणालियां किसानों को बहुमूल्य जल संसाधनों का संरक्षण करते हुए फसल की पैदावार बढ़ाने में मदद करती हैं।",
  "परिवहन में इलेक्ट्रिक वाहन, हाई-स्पीड रेल नेटवर्क और स्मार्ट यातायात प्रबंधन प्रणालियां यात्रा को अधिक स्वच्छ, तेज और सुरक्षित बना रही हैं।",
  "इसके अलावा अंतरिक्ष प्रौद्योगिकी सटीक मौसम पूर्वानुमान, आपदा प्रबंधन, वैश्विक नेविगेशन और ब्रह्मांड के गहन अन्वेषण को संभव बनाती है।",
  "कार्यस्थल पर डिजिटल सहयोग उपकरणों और स्वचालन ने रिमोट वर्क, वैश्विक आउटसोर्सिंग और अभूतपूर्व उत्पादकता का मार्ग प्रशस्त किया है।",
  "फिर भी, तीव्र तकनीकी परिवर्तन जटिल नैतिक और सामाजिक प्रश्न भी खड़े करता है जिनका समाधान मानवता को सोच-समझकर करना होगा।",
  "इलेक्ट्रॉनिक कचरा, डेटा केंद्रों द्वारा ऊर्जा की अत्यधिक खपत, बढ़ती डिजिटल असमानता और पारंपरिक नौकरियों के विस्थापन जैसे मुद्दों के लिए संतुलित नीतियों और निरंतर कौशल विकास की आवश्यकता है।",
  "प्रौद्योगिकी स्वयं एक तटस्थ उपकरण है जिसका अंतिम प्रभाव पूरी तरह से मानवीय विवेक, मूल्यों और जिम्मेदारी पर निर्भर करता है।",
  "जब स्थिरता और समावेशिता द्वारा निर्देशित किया जाता है, तो प्रौद्योगिकी में गरीबी मिटाने, बीमारियों का इलाज करने और संपूर्ण मानवता के लिए एक उज्जवल भविष्य बनाने की शक्ति होती है।"
].join(" ");
const artificialIntelligenceEnglishParagraph = [
  "Artificial Intelligence, commonly known as AI, is a transformative branch of computer science focused on building machines capable of performing tasks that typically require human intelligence.",
  "These capabilities include learning from data, recognizing patterns, understanding natural language, solving complex problems, and making autonomous decisions.",
  "Powered by machine learning, deep neural networks, and massive computing power, AI has rapidly transitioned from academic research laboratories into everyday applications used by billions of people.",
  "Today, AI systems power voice assistants, language translation tools, personalized recommendation engines, facial recognition security, and advanced generative models that can write text, create art, and assist with software coding.",
  "Across major industries, Artificial Intelligence is driving unprecedented efficiency and innovation.",
  "In healthcare, AI algorithms analyze medical scans to detect cancers and other diseases at early stages, accelerate drug discovery, and personalize patient treatment plans.",
  "In finance, AI detects fraudulent transactions in milliseconds, assesses credit risks, and automates customer support.",
  "In education and agriculture, AI-powered tools offer personalized tutoring to students in regional languages and help farmers predict crop diseases and optimize harvests.",
  "However, the rapid rise of AI also brings critical challenges that demand careful global governance and ethical oversight.",
  "Concerns regarding algorithmic bias, deepfakes and misinformation, data privacy, intellectual property rights, and the impact of automation on employment must be addressed proactively.",
  "Rather than replacing human creativity and empathy, AI achieves its greatest potential when used as a collaborative assistant that augments human intelligence.\n",
  "With responsible regulation, transparent design, and continuous human oversight, Artificial Intelligence can become one of humanity's greatest allies in solving global challenges and advancing scientific discovery."
].join(" ");
const artificialIntelligenceHindiParagraph = [
  "कृत्रिम बुद्धिमत्ता, जिसे आमतौर पर एआई कहा जाता है, कंप्यूटर विज्ञान की एक परिवर्तनकारी शाखा है जो ऐसी मशीनों के निर्माण पर केंद्रित है जो उन कार्यों को करने में सक्षम हैं जिनके लिए सामान्य रूप से मानवीय बुद्धि की आवश्यकता होती है।\n",
  "इन क्षमताओं में डेटा से सीखना, पैटर्न की पहचान करना, प्राकृतिक भाषा को समझना, जटिल समस्याओं को हल करना और स्वायत्त निर्णय लेना शामिल है।\n",
  "मशीन लर्निंग, डीप न्यूरल नेटवर्क और विशाल कंप्यूटिंग शक्ति से संचालित एआई तेजी से शैक्षणिक अनुसंधान प्रयोगशालाओं से निकलकर अरबों लोगों द्वारा उपयोग किए जाने वाले दैनिक अनुप्रयोगों में शामिल हो गया है।\n",
  "आज एआई प्रणालियां वॉयस असिस्टेंट, भाषा अनुवाद उपकरण, व्यक्तिगत अनुशंसा इंजन, चेहरा पहचान सुरक्षा और उन्नत जनरेटिव मॉडल को शक्ति प्रदान करती हैं जो टेक्स्ट लिख सकते हैं, कला बना सकते हैं और सॉफ्टवेयर कोडिंग में सहायता कर सकते हैं।\n",
  "प्रमुख उद्योगों में कृत्रिम बुद्धिमत्ता अभूतपूर्व दक्षता और नवाचार को बढ़ावा दे रही है।\n",
  "स्वास्थ्य सेवा में एआई एल्गोरिदम शुरुआती चरणों में कैंसर और अन्य बीमारियों का पता लगाने के लिए चिकित्सा स्कैन का विश्लेषण करते हैं, दवाओं की खोज में तेजी लाते हैं और रोगियों की उपचार योजनाओं को व्यक्तिगत बनाते हैं\n।",
  "वित्त क्षेत्र में एआई मिलीसेकंड में धोखाधड़ी वाले लेनदेन का पता लगाता है, ऋण जोखिमों का आकलन करता है और ग्राहक सहायता को स्वचालित करता है।\n",
  "शिक्षा और कृषि में एआई-संचालित उपकरण छात्रों को क्षेत्रीय भाषाओं में व्यक्तिगत ट्यूशन प्रदान करते हैं और किसानों को फसल रोगों की भविष्यवाणी करने तथा पैदावार बढ़ाने में मदद करते हैं।\n",
  "हालांकि, एआई का तीव्र उदय महत्वपूर्ण चुनौतियां भी लाता है जिनके लिए सावधानीपूर्वक वैश्विक शासन और नैतिक निगरानी की आवश्यकता है।\n",
  "एल्गोरिदमिक पूर्वाग्रह, डीपफेक और गलत सूचना, डेटा गोपनीयता, बौद्धिक संपदा अधिकार तथा रोजगार पर स्वचालन के प्रभाव से जुड़ी चिंताओं का सक्रिय रूप से समाधान किया जाना चाहिए।",
  "मानवीय रचनात्मकता और सहानुभूति की जगह लेने के बजाय एआई अपनी सबसे बड़ी क्षमता तब प्राप्त करता है जब इसका उपयोग मानवीय बुद्धि को बढ़ाने वाले एक सहयोगी सहायक के रूप में किया जाता है।\n",
  "जिम्मेदार विनियमन, पारदर्शी डिजाइन और निरंतर मानवीय निगरानी के साथ कृत्रिम बुद्धिमत्ता वैश्विक चुनौतियों को हल करने और वैज्ञानिक खोज को आगे बढ़ाने में मानवता की सबसे बड़ी सहयोगी बन सकती है।"
].join(" ");
const typingParagraphs = {
  easy: [
    {
      title: "The Art of Good Typing",
      text:
        "Learning to type fast and without mistakes is a very useful skill in the modern world. " +
        "Whether you are a student writing assignments, an office worker preparing daily reports, or someone chatting with friends online, good typing habits save a lot of time and effort. " +
        "When you first start learning, you should focus on accuracy rather than speed. " +
        "Many beginners try to hit the keys as quickly as possible, which only leads to frequent errors and frustration. " +
        "Instead, take your time to press the right key with the right finger. " +
        "Place your fingers gently on the home row keys—A, S, D, and F for the left hand, and J, K, L, and the semicolon for the right hand—and rest your thumbs lightly on the spacebar. " +
        "Try not to look down at the keyboard while you type. " +
        "At first, this will feel slow and difficult, and you might make several mistakes, which is completely normal. " +
        "Keep your eyes on the screen so you can catch errors immediately and build a strong connection between your mind and your fingers. " +
        "With daily practice of just fifteen to twenty minutes, your fingers will slowly develop muscle memory, meaning they will automatically know where each letter is located without you having to think about it. " +
        "Sitting properly is also very important for long typing sessions. " +
        "Keep your back straight, your feet flat on the floor, and your wrists slightly raised above the desk rather than resting heavily on the edge. " +
        "Good posture prevents hand fatigue and keeps you comfortable even when typing for an hour or more. " +
        "As you become more comfortable with the alphabet keys, start practicing common words and short sentences to improve your rhythm. " +
        "Smooth, steady typing is always better than typing in fast bursts followed by long pauses. " +
        "Do not get discouraged if your progress feels slow during the first week or two. " +
        "Every expert typist started as a beginner who struggled to find the right keys. " +
        "Use online typing tests or practice software to track your progress every few days, but do not obsess over the numbers. " +
        "Focus on keeping your accuracy above ninety-five percent, because fixing mistakes with the backspace key takes away valuable seconds. " +
        "Over time, you will notice that your words per minute are increasing naturally while your error rate goes down. " +
        "Soon, typing will feel effortless, allowing your thoughts to flow directly from your mind onto the screen without interruption."
    },
    {
      title: "Morning Walk Benefits",
      text:
        "Walking in the early morning is one of the best habits for a healthy and balanced life. " +
        "Before the busy rush of traffic, phone calls, and daily responsibilities begins, the morning hours offer a peaceful atmosphere that is hard to find later in the day. " +
        "Stepping outside just after sunrise allows you to breathe in cool, fresh air while enjoying the quiet sounds of nature, such as birds chirping and a gentle breeze rustling through the trees. " +
        "This calm environment helps to clear your mind, lower stress levels, and prepare you mentally for the tasks ahead. " +
        "From a physical health perspective, a brisk morning walk works wonders for the entire body. " +
        "It improves blood circulation, strengthens the heart, and helps regulate blood pressure naturally. " +
        "Regular walking also tones the muscles in your legs, hips, and lower back while keeping your joints flexible and strong. " +
        "Unlike heavy workouts at the gym, walking puts very little strain on your knees and ankles, making it safe and enjoyable for people of all ages. " +
        "Furthermore, getting exposure to natural morning sunlight helps your body produce vitamin D, which is essential for strong bones and a healthy immune system. " +
        "Morning light also resets your internal body clock, making it easier to fall asleep on time at night and wake up feeling refreshed the next day. " +
        "People who make walking a daily routine often notice higher energy levels throughout the afternoon, reducing their need for extra cups of tea or coffee. " +
        "Another great advantage of a morning walk is that it requires no expensive equipment, gym membership, or special training. " +
        "All you need is a pair of comfortable walking shoes, light breathable clothing, and the commitment to wake up thirty minutes earlier than usual. " +
        "You can walk alone to enjoy some quiet thinking time, listen to calming music, or invite a friend or family member to join you for company and motivation. " +
        "Even on days when you feel lazy or tired, simply putting on your shoes and stepping out the front door is usually enough to wake up your senses. " +
        "Within just ten minutes of moving, your body warms up, your mood lifts, and you feel glad that you made the effort. " +
        "Over months and years, this simple daily habit builds lasting fitness, sharpens focus, and brings a deep sense of well-being into your everyday life."
    }
  ],
  medium: [
    {
      title: "The Amazon Rainforest",
      text:
        "The Amazon rainforest is the largest and most biodiverse tropical rainforest in the world, covering an immense area of roughly five and a half million square kilometers across South America. " +
        "While the majority of the forest lies within the borders of Brazil, it also extends into Peru, Colombia, Venezuela, Ecuador, Bolivia, Guyana, Suriname, and French Guiana. " +
        "Often referred to as the lungs of the Earth, this vast ecosystem plays a vital role in regulating the global climate by absorbing billions of tons of carbon dioxide from the atmosphere and releasing oxygen through its dense canopy of trees. " +
        "Flowing directly through the heart of this green expanse is the Amazon River, which is the second longest river on the planet and carries more freshwater into the ocean than the next seven largest rivers combined. " +
        "During the annual rainy season, the river swells dramatically, flooding surrounding forest areas and creating a unique aquatic environment that supports thousands of fish species, including piranhas, electric eels, and giant river dolphins. " +
        "Beyond the riverbanks, the rainforest is home to an astonishing variety of wildlife, accounting for roughly ten percent of all known species on Earth. " +
        "Scientists estimate that millions of species of insects, tens of thousands of plant varieties, and thousands of birds, reptiles, and mammals live within its layered canopy. " +
        "Iconic creatures such as jaguars, sloths, macaws, poison dart frogs, and anacondas rely on the forest's complex food web for survival. " +
        "In addition to its ecological importance, the Amazon has been home to hundreds of indigenous communities for thousands of years. " +
        "These native tribes possess deep traditional knowledge of the forest, using native plants for food, shelter, and natural medicine while living in harmony with their surroundings. " +
        "Many modern pharmaceutical drugs used today were originally derived from compounds discovered in Amazonian plants, and researchers believe countless more medical breakthroughs remain hidden within unstudied species. " +
        "However, this irreplaceable natural treasure faces serious threats from deforestation, illegal logging, mining, and agricultural expansion. " +
        "Clearing large sections of trees not only destroys wildlife habitats and displaces indigenous peoples, but also disrupts rainfall patterns across the continent and accelerates global warming. " +
        "Protecting the Amazon requires international cooperation, strict environmental laws, sustainable farming practices, and support for local conservation efforts so that future generations can continue to benefit from this extraordinary wonder of nature."
    },
    {
      title: "History of the Internet",
      text:
        "The internet has transformed nearly every aspect of modern human civilization, yet its origins trace back to a modest government research project in the late 1960s. " +
        "During the height of the Cold War, the United States Department of Defense funded an experimental network called ARPANET, designed to allow researchers at separate universities and military facilities to share computing resources and communicate reliably even if part of the network went offline. " +
        "In October 1969, the very first message was sent between computers at the University of California, Los Angeles, and the Stanford Research Institute. " +
        "Although the system crashed after transmitting just the first two letters, that brief moment marked the birth of digital networking. " +
        "Throughout the 1970s, computer scientists developed standardized communication rules known as TCP/IP, which allowed different smaller networks to connect with one another and exchange data smoothly. " +
        "By the 1980s, academic institutions, government agencies, and scientific organizations around the world began linking their local networks together, forming the early backbone of what we now call the internet. " +
        "However, using this early network required technical knowledge and text-based commands, making it inaccessible to the general public. " +
        "Everything changed in 1989 when British computer scientist Tim Berners-Lee, working at the CERN research laboratory in Switzerland, invented the World Wide Web. " +
        "He created HTML for formatting pages, HTTP for transferring data, and the first web browser, enabling users to navigate between documents simply by clicking on links. " +
        "When graphical browsers became widely available in the mid-1990s, millions of ordinary households began connecting to the internet via dial-up telephone lines. " +
        "Businesses quickly recognized the commercial potential of this new medium, leading to the rise of search engines, online shopping platforms, and digital email services. " +
        "Over the next two decades, faster broadband connections, wireless Wi-Fi routers, and smartphones brought the internet out of desktop computer rooms and into people's pockets. " +
        "Today, billions of individuals rely on high-speed fiber and mobile networks every single second for video streaming, remote work, online education, banking, and social media. " +
        "What started as a specialized tool for a handful of researchers has evolved into an indispensable global infrastructure that connects humanity across every continent in real time."
    }
  ],
  hard: [
    {
      title: "Global Space Exploration (1969–2026)",
      text:
        "On July 20, 1969, NASA's Apollo 11 mission successfully landed the first humans on the Moon, marking a historic milestone in science and engineering! " +
        "Commander Neil Armstrong and Lunar Module Pilot Buzz Aldrin spent 21 hours and 36 minutes on the lunar surface at Tranquility Base, collecting 47.5 pounds (21.5 kg) of lunar rocks and soil while Command Module Pilot Michael Collins orbited above. " +
        "Following the Apollo program, space agencies shifted focus toward long-duration orbital research, launching space stations such as Skylab, Mir, and eventually the International Space Station (ISS) in 1998. " +
        "Orbiting at an altitude of roughly 400 kilometers and traveling at 28,000 km/h, the ISS has hosted astronauts from over 20 countries, conducting thousands of microgravity experiments in biology, physics, and materials science. " +
        "Simultaneously, robotic probes expanded humanity's reach far beyond Earth's orbit: Voyager 1 and Voyager 2 (launched in 1977) explored the outer gas giants before entering interstellar space, while Mars rovers like Spirit, Opportunity, Curiosity, and Perseverance analyzed Martian geology for signs of ancient microbial life. " +
        "By the 2020s, the space industry experienced a major transformation driven by commercial innovation and reusable rocket technology. " +
        "Private companies like SpaceX, Blue Origin, and Rocket Lab dramatically reduced launch costs by landing orbital boosters back on Earth, deploying massive satellite constellations to deliver global broadband internet. " +
        "Meanwhile, national agencies achieved remarkable breakthroughs of their own—ISRO's Chandrayaan-3 successfully executed a soft landing near the Moon's south pole in August 2023 on a budget of roughly $75 million, and China's CNSA completed its modular Tiangong space station while returning samples from the lunar far side. " +
        "Looking across 2026 and beyond, global space exploration is entering an ambitious new era focused on permanent off-world infrastructure. " +
        "NASA's Artemis program, alongside international partners and commercial lunar landers, aims to establish sustainable habitats near lunar water-ice deposits, using the Moon as a proving ground for deep-space life support systems. " +
        "At the same time, heavy-lift launch vehicles capable of carrying 100+ metric tons to low Earth orbit are paving the way for crewed expeditions to Mars, asteroid resource utilization, and next-generation space telescopes—proving that human curiosity and engineering ingenuity know no bounds."
    },
    {
      title: "Cybersecurity & Data Protection",
      text:
        "In 2026, protecting personal and corporate data requires constant vigilance, layered security protocols, and technical awareness across every connected device. " +
        "As cloud computing, artificial intelligence, and digital banking become deeply integrated into daily operations, cybercriminals continuously refine their methods to exploit software vulnerabilities and human error. " +
        "Security experts strongly recommend using unique, complex passphrases—at least 14 to 16 characters long, combining uppercase and lowercase letters, numbers, and special symbols such as @, #, $, %, &, and *—stored inside an encrypted password manager rather than reused across multiple accounts. " +
        "Equally critical is enabling multi-factor authentication (MFA/2FA), preferably through hardware security keys or time-based authenticator apps rather than SMS text messages, which remain vulnerable to SIM-swapping attacks. " +
        "On an enterprise level, cyberattacks—including targeted spear-phishing emails, zero-day exploits, distributed denial-of-service (DDoS) floods, and double-extortion ransomware—cost global businesses over $10.5 trillion annually! " +
        "Attackers frequently disguise malicious attachments as routine invoices, shipping notifications, or urgent IT alerts, tricking employees into revealing login credentials or executing unauthorized scripts. " +
        "Once inside a network, ransomware groups encrypt critical databases and demand cryptocurrency payments ranging from $50,000 to over $10 million in exchange for decryption keys. " +
        "To defend against these threats, organizations implement Zero Trust architectures, network segmentation, automated endpoint detection and response (EDR) tools, and immutable offline backups tested every 30 days. " +
        'Individual users must also practice strict digital hygiene: always verify full domain names and confirm that websites use valid TLS encryption ("https://") before submitting sensitive credentials, tax identification numbers, or credit card details. ' +
        "Applying operating system and browser patches promptly closes known security loopholes before automated bots can scan and compromise unpatched systems. " +
        "Furthermore, encrypting local hard drives (using BitLocker or FileVault) and avoiding unencrypted public Wi-Fi networks without a reliable Virtual Private Network (VPN) prevents eavesdroppers from intercepting private traffic. " +
        "Ultimately, cybersecurity is not a one-time setup but an ongoing discipline where informed habits and strong technical safeguards work together to keep digital identities secure."
    }
  ]
};


const data = {
  hi: [
    {
      title: "Para 1: Patra Lekhan",
      level: "Normal",
      text: "सेवा में,\nश्रीमान प्रधानाचार्य महोदय,\nराजकीय उच्च माध्यमिक विद्यालय,\nपटना, बिहार।\nविषय: अवकाश हेतु प्रार्थना पत्र।"
    },
    {
      title: "Para 2: Kavita",
      level: "Hard",
      text: "कोशिश करने वालों की कभी हार नहीं होती,\nनन्हीं चींटी जब दाना लेकर चलती है,\nचढ़ती दीवारों पर सौ बार फिसलती है,\nमन का विश्वास रगों में साहस भरता है।"
    },
    {
      title: "Para 3: Sarkari Exam",
      level: "Very Hard",
      text: "सफलता पाने के लिए निरंतर अभ्यास और धैर्य सबसे आवश्यक गुण हैं।\nप्रतिदिन कुछ समय निकालकर सही तरीके से टाइपिंग करने से गति और सटीकता दोनों में सुधार होता है।\nशुरू में गति के बजाय शब्दों को शुद्ध लिखने पर ध्यान देना चाहिए।"
    },
    {
      title: "Para 4: Mahtma Gandhi Full Paragraph Hindi",
      level: "Very Hard",
      text: dataMahatmaGandhiHindiParagraph
    },
    {
      title: "Para 5: Jawaharlal Nehru Full Paragraph Hindi",
      level: "Very Hard",
      text: jawaharlalNehruHindiParagraph
    },
    {
      title: "Para 6: Br. Ambedkar Full Paragraph Hindi",
      level: "Very Hard",
      text: brAmbedkarHindiParagraph
    },
    {
      title: "Para 7: A.P.J. Abdul Kalam Full Paragraph Hindi",
      level: "Very Hard",
      text: apjAbdulKalamHindiParagraph
    },
    {
      title: "Para 8: S.B.I. Full Paragraph Hindi",
      level: "Very Hard",
      text: sbiHindiParagraph
    },
    {
      title: "Para 9: Ganga River Full Paragraph Hindi",
      level: "Very Hard",
      text: gangaRiverHindiParagraph
    },
    {
      title: "Para 10: Environment Full Paragraph Hindi",
      level: "Very Hard",
      text: environmentHindiParagraph
    },
    {
      title: "Para 11: Pollution Full Paragraph Hindi",
      level: "Very Hard",  
      text: pollutionHindiParagraph
    },
    {
      title: "Para 12: Himalayas Full Paragraph Hindi",
      level: "Very Hard",
      text: himalayasHindiParagraph
    },
    {
      title: "Para 13: Indian constitution Full Paragraph Hindi",
      level: "Very Hard",
      text: indianConstitutionHindiParagraph
    },
    {
      title: "Para 14: Computer Full Paragraph Hindi",
      level: "Very Hard",
      text:computerHindiParagraph
    },
    {
      title: "Para 15: Mobile Full Paragraph Hindi",
      level: "Very Hard",
      text: mobileHindiParagraph
    },
    {
      title: "Para 16: Technology Full Paragraph Hindi",
      level: "Very Hard", 
      text: technologyHindiParagraph
    },
    {
      title: "Para 17: Artificail Intelligence Full Paragraph Hindi",
      level: "Very Hard", 
      text: artificialIntelligenceHindiParagraph
    }

  ],
  en: [
    {
      title: "Para : Easy to Hard",
      level: "Easy",
      text: typingParagraphs
    },
    {
      title: "Para 1: Formal Letter",
      level: "Normal",
      text: "To,\nThe Principal,\nGovernment High School,\nPatna, Bihar.\nSubject: Application for two days leave."
    },
    {
      title: "Para 2: Daily Practice",
      level: "Hard",
      text: "Practice makes a man perfect when you stay consistent every single day.\nTyping fast with high accuracy takes focus, relaxed fingers, and steady rhythm.\nAlways watch the target text carefully instead of looking down at the keys."
    },
    {
      title: "Para 3: Mahatma Gandhi",
      level: "Very Hard",
      text: mahatmaGandhiFullParagraph
    },
    {
      title: "Para 4: Jawaharlal Nehru Full Paragraph English",
      level: "Very Hard",
      text: jawaharlalNehruEnglishParagraph
    },
    {
      title: "Para 5: Br. Ambedkar Full Paragraph English",
      level: "Very Hard",
      text: brAmbedkarEnglishParagraph
    },
    {
      title: "Para 6: A.P.J. Abdul Kalam Full Paragraph English",
      level: "Very Hard",
      text: apjAbdulKalamEnglishParagraph
    },
    {
      title: "Para 7: S.B.I. Full paragraph English",
      level: "Very Hard",
      text: sbiEnglishParagraph
    },
    {
      title: "Para 8: Ganga River Full Paragraph English",
      level: "Very Hard",
      text: gangaRiverEnglishParagraph
    },
    {
      title: "Para 9: Environment Full Paragraph English",
      level: "Very Hard",
      text: environmentEnglishParagraph
    },
    {
      title: "Para 10: Pollution Full Paragraph English",
      level: "Very Hard",
      text: pollutionEnglishParagraph
    },
    {
      title: "Para 11: Himalayas Full Paragraph English",
      level: "Very Hard",
      text: himalayasEnglishParagraph
    },
    {
      title: "Para 12: Indian constitution Full Paragraph English",
      level: "Very Hard",
      text: indianConstitutionEnglishParagraph
    },
    {
      title: "Para 13: Computer Full Paragraph English",
      level: "Very Hard",
      text: computerEnglishParagraph
    },
    {
      title: "Para 14: Mobile Full Paragraph English",
      level: "Very Hard",
      text: mobileEnglishParagraph
    },
    {
      title: "Para 15: Technology Full Paragraph English",
      level: "Very Hard",
      text: technologyEnglishParagraph
    },
    {
      title: "Para 16: Artificial Intelligence Full Paragraph English",
      level: "Very Hard",
      text: artificialIntelligenceEnglishParagraph
    }
  ]
}

const gameWords = {
  en: ["speed", "focus", "india", "keyboard", "victory", "practice", "future", "coding", "wisdom", "freedom", "courage", "planet", "system", "rocket", "energy", "target", "school", "master", "silent", "garden", "computer", "science", "family", "successfully", "knowledge", "development", "Education", "Programing", "Typing", "Practice", "Learning", "Typing Master", "Typing Speed", "Typing Test", "Typing Game", "Brinjal", "India", "Hindi", "English", "Keyboard", "Cars", "Rocket", "Scientist", "Artificial Intelligence", "Mahatma Gandhi", "Jawaharlal Nehru", "B.R. Ambedkar", "A.P.J. Abdul Kalam", "S.B.I.", "Ganga River", "Environment", "Pollution", "Himalayas", "Indian Constitution"],
  hi: ["भारत", "सफलता", "अभ्यास", "मेहनत", "समय", "ज्ञान", "विकास", "शिक्षा", "कंप्यूटर", "परीक्षा", "सत्य", "साहस", "विश्वास", "प्रगति", "आजादी", "दिशा", "लक्ष्य", "किताब", "विज्ञान", "परिवार"]
};

const $ = id => document.getElementById(id);
const seg = typeof Intl !== "undefined" && Intl.Segmenter ? new Intl.Segmenter("hi", { granularity: "grapheme" }) : null;
const splitChars = str => seg ? Array.from(seg.segment(str), s => s.segment) : Array.from(str);

let currentMode = "practice";
let lang = "en", activeText = data.en[0].text, activeLevel = data.en[0].level;
let baseTokens = [], tokens = [], isFreeTime = false, totalSec = 60, remSec = 60, elapsedSec = 0;
let timer = null, running = false, finished = false, bsAllowed = false;
let errors = 0, correct = 0, typed = 0, totalKeystrokes = 0, lastVal = "", lockedPrefix = "";

function fillFontDropdown() {
  const sel = $("fontSel");
  sel.innerHTML = "";
  fonts[lang].forEach((f, idx) => {
    const opt = document.createElement("option");
    opt.value = idx;
    opt.textContent = f.name;
    sel.appendChild(opt);
  });
  applyFont(0);
}

function applyFont(idx) {
  const chosen = fonts[lang][idx] || fonts[lang][0];
  $("disp").style.fontFamily = chosen.css;
  $("inBox").style.fontFamily = chosen.css;
}

function fillParaDropdown() {
  const sel = $("paraSel");
  sel.innerHTML = "";
  data[lang].forEach((item, idx) => {
    const opt = document.createElement("option");
    opt.value = idx;
    opt.textContent = `${item.title} [${item.level}]`;
    sel.appendChild(opt);
  });
}

function getAutoLevel(txt) {
  const wList = txt.trim().split(/\s+/).filter(Boolean);
  const avgLen = wList.reduce((s, w) => s + w.length, 0) / Math.max(1, wList.length);
  const hasSymbols = /[();:"'\-—0-9]/.test(txt);
  if (wList.length > 150 || avgLen > 6.2 || hasSymbols) return "Very Hard";
  if (wList.length > 45 || avgLen > 5) return "Hard";
  return "Normal";
}

function fmt(s) {
  return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}

function parseTokens(txt) {
  const lines = txt.replace(/\r\n/g, "\n").trim().split("\n");
  const list = [];
  lines.forEach(line => {
    const lineWords = line.trim().split(/\s+/).filter(Boolean);
    lineWords.forEach((w, wIdx) => {
      list.push({ word: w, sep: wIdx === lineWords.length - 1 ? "\n" : " " });
    });
  });
  return list;
}

function appendParagraphAgain() {
  const startIdx = tokens.length;
  baseTokens.forEach((item, offset) => {
    const idx = startIdx + offset;
    tokens.push({ word: item.word, sep: item.sep });
    const ws = document.createElement("span");
    ws.className = idx === 0 ? "word active" : "word";
    splitChars(item.word).forEach(c => {
      const cs = document.createElement("span");
      cs.textContent = c;
      ws.appendChild(cs);
    });
    $("disp").appendChild(ws);
    if (item.sep === "\n") {
      const mark = document.createElement("span");
      mark.className = "enter-mark";
      mark.textContent = "↵";
      $("disp").appendChild(mark);
      $("disp").appendChild(document.createElement("br"));
    }
  });
}

function render(txt, lvl) {
  const level = lvl || getAutoLevel(txt);
  const cls = level === "Very Hard" ? "diff-very-hard" : (level === "Hard" ? "diff-hard" : "diff-normal");
  const wCount = txt.trim().split(/\s+/).filter(Boolean).length;
  $("paraMetaBar").innerHTML = `<span>Words: <b>${wCount}</b></span><span>Difficulty: <span class="diff-badge ${cls}">${level}</span></span>`;
  baseTokens = parseTokens(txt);
  tokens = [];
  $("disp").innerHTML = "";
  $("disp").scrollTop = 0;
  appendParagraphAgain();
}

function getTypedEntries(val) {
  const entries = [], regex = /([^\s]+)(\s*)/g;
  let match;
  while ((match = regex.exec(val)) !== null) {
    entries.push({ word: match[1], rawSep: match[2], hasSep: match[2].length > 0 });
  }
  return entries;
}

function calc() {
  const activeSeconds = isFreeTime ? elapsedSec : (totalSec - remSec);
  const mins = Math.max(activeSeconds / 60, 1 / 60);
  const grossWpm = totalKeystrokes > 0 ? Math.round((totalKeystrokes / 5) / mins) : 0;
  const netWpm = typed > 0 ? Math.round((correct / 5) / mins) : 0;
  const acc = typed > 0 ? Math.max(0, Math.round(((typed - errors) / typed) * 100)) : 100;
  $("lGross").textContent = grossWpm;
  $("lWpm").textContent = netWpm;
  $("lErr").textContent = errors;
  $("lAcc").textContent = acc + "%";
  return { grossWpm, netWpm, acc };
}

function analyzeWords() {
  const entries = getTypedEntries($("inBox").value);
  let okW = 0, badW = 0, mistakes = [];
  entries.forEach((ent, i) => {
    if (i < tokens.length) {
      const target = tokens[i];
      const sepOk = target.sep === "\n" ? ent.rawSep.includes("\n") : !ent.rawSep.includes("\n");
      if (ent.word === target.word && sepOk) okW++;
      else {
        badW++;
        const tLbl = ent.word + (ent.rawSep.includes("\n") ? "[Enter]" : "");
        const eLbl = target.word + (target.sep === "\n" ? "[Enter]" : "");
        mistakes.push({ typed: tLbl, expected: eLbl });
      }
    }
  });
  return { okW, badW, mistakes };
}

function reset() {
  clearInterval(timer);
  running = finished = false;
  errors = correct = typed = totalKeystrokes = elapsedSec = 0;
  lastVal = lockedPrefix = "";
  const durVal = $("dur").value;
  isFreeTime = durVal === "free";
  if (isFreeTime) {
    $("time").textContent = "00:00";
  } else {
    const mins = durVal === "custom" ? Math.max(1, parseInt($("customMinIn").value, 10) || 1) : parseInt(durVal, 10);
    totalSec = mins * 60;
    remSec = totalSec;
    $("time").textContent = fmt(remSec);
  }
  $("finishBtn").disabled = false;
  $("lGross").textContent = "0";
  $("lWpm").textContent = "0";
  $("lErr").textContent = "0";
  $("lAcc").textContent = "100%";
  $("inBox").value = "";
  $("inBox").disabled = false;
  $("inBox").classList.remove("typing-active");
  $("resBox").classList.add("hidden");
  $("mistakeBox").classList.add("hidden");
  $("mistakeList").innerHTML = "";
  render(activeText, activeLevel);
  if (currentMode === "practice") $("inBox").focus();
}

function finish() {
  if (finished) return;
  finished = true;
  clearInterval(timer);
  running = false;
  $("inBox").disabled = true;
  $("inBox").classList.remove("typing-active");
  $("finishBtn").disabled = true;
  update(true);
  const r = calc(), ws = analyzeWords();
  $("fGross").textContent = r.grossWpm;
  $("fWpm").textContent = r.netWpm;
  $("fAcc").textContent = r.acc + "%";
  $("fErr").textContent = errors;
  $("fOkW").textContent = ws.okW;
  $("fBadW").textContent = ws.badW;
  if (!$("testDateIn").value) {
    $("testDateIn").value = new Date().toISOString().split("T")[0];
  }
  const mList = $("mistakeList");
  mList.innerHTML = "";
  if (ws.mistakes.length > 0) {
    ws.mistakes.forEach(m => {
      const tag = document.createElement("span");
      tag.className = "m-tag";
      const badSpan = document.createElement("span");
      badSpan.className = "m-bad";
      badSpan.textContent = m.typed;
      const okSpan = document.createElement("span");
      okSpan.className = "m-ok";
      okSpan.textContent = m.expected;
      tag.appendChild(badSpan);
      tag.appendChild(document.createTextNode(" => "));
      tag.appendChild(okSpan);
      mList.appendChild(tag);
    });
    $("mistakeBox").classList.remove("hidden");
  }
  $("resBox").classList.remove("hidden");
}

function start() {
  if (running || finished) return;
  running = true;
  timer = setInterval(() => {
    if (isFreeTime) {
      elapsedSec++;
      $("time").textContent = fmt(elapsedSec);
      calc();
    } else {
      remSec--;
      $("time").textContent = fmt(remSec);
      calc();
      if (remSec <= 0) finish();
    }
  }, 1000);
}

function update(forceAll = false) {
  const val = $("inBox").value;
  const entries = getTypedEntries(val);
  const completedCount = forceAll ? entries.length : entries.filter(e => e.hasSep).length;
  while (!forceAll && completedCount >= tokens.length && baseTokens.length > 0) {
    appendParagraphAgain();
  }
  const wSpans = $("disp").querySelectorAll(".word");
  const actIdx = Math.min(completedCount, wSpans.length - 1);
  let errCnt = 0, completedTypedChars = 0;

  wSpans.forEach((ws, i) => {
    const act = !forceAll && i === actIdx;
    ws.classList.toggle("active", act);
    if (act) $("disp").scrollTop = Math.max(0, ws.offsetTop - $("disp").clientHeight / 2 + ws.offsetHeight / 2);
    const cSpans = ws.querySelectorAll("span");
    const ent = entries[i], target = tokens[i];
    if (i < completedCount && ent && target) {
      const cwArr = splitChars(ent.word), targetArr = splitChars(target.word);
      const isSepValid = target.sep === "\n" ? ent.rawSep.includes("\n") : !ent.rawSep.includes("\n");
      const isWordExact = ent.word === target.word && isSepValid;
      completedTypedChars += cwArr.length;
      cSpans.forEach(cs => { cs.className = isWordExact ? "correct" : "wrong"; });
      if (!isWordExact) {
        const diff = Math.abs(targetArr.length - cwArr.length);
        let charMismatches = 0;
        const minLen = Math.min(targetArr.length, cwArr.length);
        for (let k = 0; k < minLen; k++) {
          if (targetArr[k] !== cwArr[k]) charMismatches++;
        }
        errCnt += Math.max(1, charMismatches + diff);
      }
    } else {
      cSpans.forEach(cs => { cs.className = ""; });
    }
  });

  errors = errCnt;
  totalKeystrokes = splitChars(val).length;
  typed = completedTypedChars;
  correct = Math.max(0, typed - errors);
  calc();
}

function toggleBackspace() {
  bsAllowed = !bsAllowed;
  $("bsBtn").textContent = bsAllowed ? "Backspace: ON" : "Backspace: OFF";
  $("bsBtn").className = bsAllowed ? "on" : "off";
  $("inBox").focus();
}

function toggleShortcuts() {
  $("shortcutBar").classList.toggle("hidden");
  $("inBox").focus();
}

function nextParagraph() {
  const list = data[lang];
  const curIdx = parseInt($("paraSel").value, 10);
  const nextIdx = isNaN(curIdx) ? 0 : (curIdx + 1) % list.length;
  $("paraSel").value = nextIdx;
  activeText = list[nextIdx].text;
  activeLevel = list[nextIdx].level;
  reset();
}

function switchLanguage() {
  lang = lang === "en" ? "hi" : "en";
  $("langSel").value = lang;
  fillFontDropdown();
  fillParaDropdown();
  activeText = data[lang][0].text;
  activeLevel = data[lang][0].level;
  reset();
}

document.addEventListener("keydown", e => {
  if (currentMode !== "practice") return;
  if (e.key === "Escape") {
    e.preventDefault();
    reset();
  } else if (e.ctrlKey && e.key === "Enter") {
    e.preventDefault();
    finish();
  } else if (e.altKey) {
    const k = e.key.toLowerCase();
    if (k === "r") { e.preventDefault(); reset(); }
    else if (k === "b") { e.preventDefault(); toggleBackspace(); }
    else if (k === "n") { e.preventDefault(); nextParagraph(); }
    else if (k === "l") { e.preventDefault(); switchLanguage(); }
    else if (k === "s") { e.preventDefault(); toggleShortcuts(); }
    else if (k === "c") {
      e.preventDefault();
      $("custBox").classList.toggle("hidden");
      if (!$("custBox").classList.contains("hidden")) $("custIn").focus();
    }
  }
});

$("langSel").onchange = e => {
  lang = e.target.value;
  fillFontDropdown();
  fillParaDropdown();
  activeText = data[lang][0].text;
  activeLevel = data[lang][0].level;
  reset();
};

$("fontSel").onchange = e => {
  applyFont(parseInt(e.target.value, 10));
  $("inBox").focus();
};

$("paraSel").onchange = e => {
  if (e.target.value !== "custom") {
    const item = data[lang][parseInt(e.target.value, 10)];
    activeText = item.text;
    activeLevel = item.level;
    reset();
  }
};

$("dur").onchange = () => {
  $("customTimeBox").classList.toggle("hidden", $("dur").value !== "custom");
  reset();
};

$("setCustomTimeBtn").onclick = reset;
$("fSlider").oninput = e => {
  $("disp").style.fontSize = e.target.value + "px";
  $("fVal").textContent = e.target.value + "px";
};
$("hSlider").oninput = e => {
  $("disp").style.height = e.target.value + "px";
  $("hVal").textContent = e.target.value + "px";
};

if (window.innerWidth <= 600) {
  $("hSlider").value = 120;
  $("disp").style.height = "120px";
  $("hVal").textContent = "120px";
}
$("shortcutBtn").onclick = toggleShortcuts;
$("bsBtn").onclick = toggleBackspace;

$("inBox").onkeydown = e => {
  const el = $("inBox");
  if (!bsAllowed && (e.key === "Backspace" || e.key === "Delete")) { e.preventDefault(); return; }
  if (bsAllowed && e.key === "Backspace" && el.selectionStart <= lockedPrefix.length && el.selectionEnd <= lockedPrefix.length) e.preventDefault();
  if (bsAllowed && e.key === "Delete" && el.selectionStart < lockedPrefix.length) e.preventDefault();
};

$("inBox").oninput = () => {
  const el = $("inBox");
  let val = el.value;
  if (!val.startsWith(lockedPrefix)) {
    const extra = val.length > lockedPrefix.length ? val.slice(lockedPrefix.length) : "";
    el.value = lockedPrefix + extra;
    val = el.value;
  }
  if (!bsAllowed && val.length < lastVal.length) { el.value = lastVal; return; }
  const lastSepIdx = Math.max(val.lastIndexOf(" "), val.lastIndexOf("\n"));
  if (lastSepIdx >= 0 && lastSepIdx + 1 > lockedPrefix.length) lockedPrefix = val.slice(0, lastSepIdx + 1);
  lastVal = el.value;
  if (!running && el.value.trim().length > 0) start();
  if (!finished && el.value.length > 0) el.classList.add("typing-active");
  update(false);
};

$("custToggle").onclick = () => $("custBox").classList.toggle("hidden");
$("custApply").onclick = () => {
  const t = $("custIn").value.trim();
  if (!t) return alert("Pehle box me paragraph paste karein.");
  activeText = t;
  activeLevel = null;
  if (!$("paraSel").querySelector('option[value="custom"]')) {
    const opt = document.createElement("option");
    opt.value = "custom";
    opt.textContent = "Custom Paragraph";
    $("paraSel").appendChild(opt);
  }
  $("paraSel").value = "custom";
  $("custBox").classList.add("hidden");
  reset();
};

$("copyResBtn").onclick = async () => {
  const sName = $("studentNameIn").value.trim() || "N/A";
  const tDate = $("testDateIn").value || new Date().toISOString().split("T")[0];
  const langName = lang === "en" ? "English" : "Hindi";
  const paraTitle = $("paraSel").options[$("paraSel").selectedIndex]?.text || "Custom Paragraph";
  const mistakesText = Array.from(document.querySelectorAll("#mistakeList .m-tag"))
    .map(el => el.textContent.trim())
    .join(", ");

  const report = [
    "=== TYPING SPEED TEST RESULT ===",
    `Student Name: ${sName}`,
    `Date: ${tDate}`,
    `Language: ${langName}`,
    `Paragraph: ${paraTitle}`,
    `Gross Speed: ${$("fGross").textContent} WPM`,
    `Net Speed: ${$("fWpm").textContent} WPM`,
    `Accuracy: ${$("fAcc").textContent}`,
    `Char Errors: ${$("fErr").textContent}`,
    `Correct Words: ${$("fOkW").textContent}`,
    `Wrong Words: ${$("fBadW").textContent}`,
    mistakesText ? `Mistakes: ${mistakesText}` : "Mistakes: None (100% Clean)"
  ].join("\n");

  try {
    await navigator.clipboard.writeText(report);
    $("copyResBtn").textContent = "Copied!";
    $("copyResBtn").className = "on";
    setTimeout(() => {
      $("copyResBtn").textContent = "Copy Result";
      $("copyResBtn").className = "sec";
    }, 2000);
  } catch (err) {
    alert("Copy nahi ho paya, kripya manually select karke copy karein.");
  }
};

$("printResBtn").onclick = () => window.print();
$("finishBtn").onclick = finish;
$("restBtn").onclick = reset;

// ================= TYPING GAME LOGIC =================
let gRunning = false, gScore = 0, gBest = 0, gLives = 5, gLevel = 1, gSoundOn = true;
let gActiveWords = [], gLoop = null, gSpawner = null;
let audioCtx = null;

function playSound(type) {
  if (!gSoundOn) return;
  try {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;

    if (type === "blast") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(1040, now + 0.12);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.13);
      osc.start(now);
      osc.stop(now + 0.13);
    } else if (type === "levelup") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, now);
      osc.frequency.setValueAtTime(880, now + 0.1);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.28);
    } else if (type === "miss") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.2);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.22);
    } else if (type === "gameover") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.linearRampToValueAtTime(240, now + 0.18);
      osc.frequency.linearRampToValueAtTime(130, now + 0.45);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.48);
      osc.start(now);
      osc.stop(now + 0.48);
    }
  } catch (e) {}
}

$("gSoundBtn").onclick = () => {
  gSoundOn = !gSoundOn;
  $("gSoundBtn").textContent = gSoundOn ? "Sound: ON" : "Sound: OFF";
  $("gSoundBtn").className = gSoundOn ? "on" : "off";
  if (gRunning) $("gInput").focus();
};

function setMode(mode) {
  currentMode = mode;
  const isGame = mode === "game";
  $("practiceModeBtn").classList.toggle("active", !isGame);
  $("gameModeBtn").classList.toggle("active", isGame);
  $("practiceSection").classList.toggle("hidden", isGame);
  $("gameSection").classList.toggle("hidden", !isGame);

  if (isGame) {
    clearInterval(timer);
    running = false;
  } else {
    stopGame("Start Game dabayein aur girte hue words ko type karein!");
    $("inBox").focus();
  }
}$("practiceModeBtn").onclick = () => setMode("practice");
$("gameModeBtn").onclick = () => setMode("game");

function spawnWord() {
  if (!gRunning) return;
  const list = gameWords[$("gLang").value];
  const text = list[Math.floor(Math.random() * list.length)];
  const el = document.createElement("div");
  el.className = "falling-word";
  el.textContent = text;
  $("gameArena").appendChild(el);

  const maxLeft = Math.max(10, $("gameArena").clientWidth - el.offsetWidth - 15);
  el.style.left = Math.floor(Math.random() * maxLeft) + "px";

  gActiveWords.push({ text, el, y: 0, speed: 0.7 + gLevel * 0.25 });
}

function updateLivesUI() {
  $("gLives").textContent = gLives > 0 ? "❤️".repeat(gLives) : "💀";
}

function stopGame(msg = "") {
  gRunning = false;
  clearInterval(gLoop);
  clearInterval(gSpawner);
  gActiveWords.forEach(w => w.el.remove());
  gActiveWords = [];
  $("gInput").disabled = true;
  $("gInput").value = "";
  if (msg) {
    $("gMsg").innerHTML = msg;
    $("gMsg").classList.remove("hidden");
  }
}

function startGame() {
  stopGame();
  gRunning = true;
  gScore = 0;
  gLives = 5;
  gLevel = 1;
  $("gScore").textContent = "0";
  $("gLevel").textContent = "1";
  updateLivesUI();
  $("gMsg").classList.add("hidden");
  $("gInput").disabled = false;
  $("gInput").value = "";
  $("gInput").focus();

  spawnWord();
  gSpawner = setInterval(spawnWord, 2000);

  gLoop = setInterval(() => {
    const arenaH = $("gameArena").clientHeight;
    for (let i = gActiveWords.length - 1; i >= 0; i--) {
      const w = gActiveWords[i];
      w.y += w.speed;
      w.el.style.top = w.y + "px";

      if (w.y + w.el.offsetHeight >= arenaH) {
        w.el.remove();
        gActiveWords.splice(i, 1);
        gLives--;
        updateLivesUI();
        if (gLives <= 0) {
          playSound("gameover");
          stopGame(`Game Over!<br>Final Score: ${gScore} (Level ${gLevel})`);
          return;
        } else {
          playSound("miss");
        }
      }
    }
  }, 20);
}

$("gStartBtn").onclick = startGame;

$("gInput").oninput = () => {
  const val = $("gInput").value.trim();
  if (!val) {
    gActiveWords.forEach(w => w.el.classList.remove("matched"));
    return;
  }

  let exactIdx = -1;
  gActiveWords.forEach((w, idx) => {
    if (w.text === val) exactIdx = idx;
    else w.el.classList.toggle("matched", w.text.startsWith(val));
  });

  if (exactIdx !== -1) {
    gActiveWords[exactIdx].el.remove();
    gActiveWords.splice(exactIdx, 1);
    $("gInput").value = "";
    gScore += 10;
    if (gScore > gBest) {
      gBest = gScore;
      $("gBest").textContent = gBest;
    }
    const newLevel = Math.floor(gScore / 50) + 1;
    if (newLevel > gLevel) {
      gLevel = newLevel;
      playSound("levelup");
    } else {
      playSound("blast");
    }
    $("gScore").textContent = gScore;
    $("gLevel").textContent = gLevel;
  }
};

fillFontDropdown();
fillParaDropdown();
reset();