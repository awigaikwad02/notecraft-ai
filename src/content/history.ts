import type { Subject } from '../lib/types'

export const history: Subject = {
  "id": "history",
  "name": "History",
  "tagline": "Turning points that made the modern world: machines, empires and the road to war.",
  "chapters": [
    {
      "id": "industrial-revolution",
      "title": "The Industrial Revolution",
      "subtitle": "Britain, c.1760–1840, and the making of industrial society",
      "origin": "demo",
      "readMinutes": 12,
      "overview": "Between roughly 1760 and 1840 Britain became the first society to shift from hand production and organic energy to machines, factories and coal-fired steam power. A combination of cheap coal, high wages, capital, overseas markets and a culture of practical invention explains why the change began there. New textile machines, James Watt’s improved steam engine and, later, railways transformed how goods were made and moved, while towns grew at unprecedented speed. The human cost of crowded cities and long factory hours prompted reform such as the Factory Acts, and the industrial model soon spread to Belgium, France, Germany and the United States.",
      "keyConcepts": [
        {
          "term": "Industrial Revolution",
          "explanation": "The shift, beginning in Britain c.1760, from hand tools and water/muscle power to powered machinery, factories and fossil fuels."
        },
        {
          "term": "Factory system",
          "explanation": "Production concentrated in one building with powered machines, a disciplined workforce and fixed hours, replacing the domestic (putting-out) system."
        },
        {
          "term": "Domestic (putting-out) system",
          "explanation": "Pre-industrial method where merchants supplied raw materials to families who spun or wove at home and were paid by the piece."
        },
        {
          "term": "Steam power",
          "explanation": "Energy from burning coal to make steam; Watt’s separate condenser (patented 1769) made engines far more fuel-efficient."
        },
        {
          "term": "Urbanization",
          "explanation": "The growth of towns as people moved from the countryside to work in factories; by 1851 over half of Britain’s population was urban."
        },
        {
          "term": "Factory Acts",
          "explanation": "Laws regulating working conditions; the 1833 Act banned children under 9 from textile mills and appointed inspectors to enforce it."
        }
      ],
      "sections": [
        {
          "id": "why-britain-first",
          "heading": "Why Britain industrialized first",
          "simple": "Britain had lots of cheap coal, workers who were expensive to hire, money to invest and big markets to sell to. That made it worth inventing machines that saved labor.",
          "blocks": [
            {
              "type": "p",
              "text": "No single cause explains Britain’s lead. Historians point to a cluster of **favorable conditions** that came together in the eighteenth century, making mechanization both possible and profitable."
            },
            {
              "type": "list",
              "items": [
                "**Coal and iron** – large, accessible coalfields near rivers and the coast; Abraham Darby’s use of coke to smelt iron at Coalbrookdale (1709) freed ironmaking from charcoal.",
                "**Capital** – profits from trade, agriculture and empire, plus a developed banking system, provided money to invest.",
                "**Markets** – a growing home population and colonial and overseas trade created demand, especially for cotton cloth.",
                "**Agricultural change** – enclosure and improved farming fed a rising population and released labor for industry.",
                "**Transport** – navigable rivers, coastal shipping and a canal network (e.g. the Bridgewater Canal, 1761) moved bulky coal cheaply.",
                "**Political stability and institutions** – secure property rights, a patent system and no internal customs barriers."
              ]
            },
            {
              "type": "definition",
              "term": "High-wage economy thesis",
              "text": "Robert C. Allen’s argument that Britain’s unusually high wages and cheap coal made labor-saving, energy-using machines profitable there before anywhere else."
            },
            {
              "type": "callout",
              "tone": "tip",
              "title": "Memory aid: “CCMATS”",
              "text": "Coal, Capital, Markets, Agriculture, Transport, Stability – six conditions behind Britain’s head start."
            }
          ]
        },
        {
          "id": "key-inventions",
          "heading": "Key inventions: textiles and steam",
          "simple": "New machines let one worker spin many threads at once, and Watt’s steam engine gave factories a powerful, reliable energy source that did not depend on rivers.",
          "blocks": [
            {
              "type": "p",
              "text": "The **cotton industry** led the way. Each invention solved a bottleneck: faster weaving created demand for more yarn, which pushed inventors to mechanize spinning."
            },
            {
              "type": "table",
              "title": "Key inventions timeline",
              "headers": [
                "Date",
                "Invention",
                "Inventor",
                "Significance"
              ],
              "rows": [
                [
                  "1712",
                  "Atmospheric steam engine",
                  "Thomas Newcomen",
                  "Pumped water from mines, but used huge amounts of coal"
                ],
                [
                  "1733",
                  "Flying shuttle",
                  "John Kay",
                  "Doubled weaving speed, creating a shortage of yarn"
                ],
                [
                  "c.1764",
                  "Spinning jenny",
                  "James Hargreaves",
                  "One worker could spin several threads at once (at first 8)"
                ],
                [
                  "1769",
                  "Water frame (patented)",
                  "Richard Arkwright",
                  "Water-powered spinning of strong thread; led to mills"
                ],
                [
                  "1769",
                  "Separate condenser (patented)",
                  "James Watt",
                  "Made steam engines far more fuel-efficient"
                ],
                [
                  "1779",
                  "Spinning mule",
                  "Samuel Crompton",
                  "Combined jenny and water frame to make fine, strong yarn"
                ],
                [
                  "1781",
                  "Rotary motion (sun-and-planet gear)",
                  "James Watt",
                  "Let steam engines turn machinery, not just pump"
                ]
              ]
            },
            {
              "type": "definition",
              "term": "Separate condenser",
              "text": "Watt’s improvement (patented 1769) that condensed steam in a separate chamber, so the main cylinder stayed hot and far less coal was wasted."
            },
            {
              "type": "p",
              "text": "In 1775 Watt went into partnership with the Birmingham manufacturer **Matthew Boulton**. Once Watt’s engines could produce **rotary motion** (1781), factories no longer had to be built beside fast-flowing rivers and could cluster on coalfields and in towns."
            },
            {
              "type": "callout",
              "tone": "warning",
              "title": "Common mistake",
              "text": "Watt did not invent the steam engine. Newcomen’s engine existed from 1712; Watt’s achievement was making it efficient and able to drive machinery."
            }
          ]
        },
        {
          "id": "factories-and-railways",
          "heading": "The factory system and the railway age",
          "simple": "Work moved from homes into big mills run by the clock, and from the 1820s railways moved goods and people faster and cheaper than ever before.",
          "blocks": [
            {
              "type": "p",
              "text": "Richard Arkwright’s mill at **Cromford, Derbyshire (1771)** is often seen as the model early factory: water-powered machinery, hundreds of workers and strict shifts. Workers now had to follow the pace of machines and the factory bell rather than their own rhythm."
            },
            {
              "type": "definition",
              "term": "Factory discipline",
              "text": "The rules, fines and fixed hours used to make workers keep time with machines – a sharp break from the flexible routines of domestic work."
            },
            {
              "type": "list",
              "items": [
                "**1825** – Stockton and Darlington Railway opens, using steam locomotives to haul coal.",
                "**1829** – Robert Stephenson’s *Rocket* wins the Rainhill Trials.",
                "**1830** – Liverpool and Manchester Railway opens: the first inter-city line relying entirely on steam locomotives with timetabled passenger services.",
                "**1840s** – “Railway mania”: a speculative boom in railway building across Britain."
              ]
            },
            {
              "type": "callout",
              "tone": "example",
              "title": "Railways as a multiplier",
              "text": "Railways created huge demand for coal, iron and engineering, cut transport costs, carried fresh food to cities and led to standardised “railway time” across Britain."
            }
          ]
        },
        {
          "id": "urbanization-and-conditions",
          "heading": "Urbanization, working conditions and reform",
          "simple": "Towns grew so fast that housing, water and sewers could not keep up. Long hours, child labor and disease led Parliament to pass laws such as the Factory Acts.",
          "blocks": [
            {
              "type": "p",
              "text": "Manchester – nicknamed “Cottonopolis” – grew from about 75,000 people in 1801 to over 300,000 by 1851. The **1851 census** showed that, for the first time in any large country, more than half of Britain’s population lived in towns."
            },
            {
              "type": "list",
              "items": [
                "Back-to-back housing, overcrowding and cellar dwellings.",
                "Contaminated water and poor sewage, leading to cholera outbreaks (e.g. 1831–32 and 1848–49).",
                "Working days of 12–14 hours, dangerous unguarded machinery and widespread child labor.",
                "Friedrich Engels described Manchester’s slums in *The Condition of the Working Class in England* (1845)."
              ]
            },
            {
              "type": "definition",
              "term": "Factory Act 1833",
              "text": "Banned children under 9 from textile mills, limited hours for children aged 9–13 and young people aged 13–18, and appointed four factory inspectors."
            },
            {
              "type": "table",
              "title": "Key reforms",
              "headers": [
                "Date",
                "Reform",
                "Main terms"
              ],
              "rows": [
                [
                  "1833",
                  "Factory Act",
                  "No children under 9 in textile mills; hour limits for under-18s; four inspectors"
                ],
                [
                  "1842",
                  "Mines Act",
                  "Banned women, girls and boys under 10 from working underground"
                ],
                [
                  "1847",
                  "Ten Hours Act",
                  "Limited women and young people (13–18) in textile mills to 10 hours a day"
                ],
                [
                  "1848",
                  "Public Health Act",
                  "Allowed local boards of health to improve water and sewerage"
                ]
              ]
            },
            {
              "type": "callout",
              "tone": "tip",
              "title": "Exam tip",
              "text": "Reform was gradual: early Acts applied mainly to textiles and to children, and only effective inspection made them work. Avoid implying 1833 “ended” child labor."
            }
          ]
        },
        {
          "id": "consequences-and-spread",
          "heading": "Consequences and the spread of industry",
          "simple": "Industry made Britain rich and powerful and created a new working class and middle class. Other countries such as Belgium, Germany and the USA then copied British methods.",
          "blocks": [
            {
              "type": "list",
              "items": [
                "**Economic** – sustained growth, cheaper goods, Britain as the “workshop of the world” by the mid-nineteenth century.",
                "**Social** – a new industrial working class and an expanding middle class of manufacturers and professionals.",
                "**Political** – pressure for reform, trade unions and movements such as Chartism (1838–1850s).",
                "**Environmental** – smoke-filled towns, polluted rivers and a growing dependence on coal."
              ]
            },
            {
              "type": "definition",
              "term": "Workshop of the world",
              "text": "A phrase describing mid-Victorian Britain’s dominance in manufacturing, symbolised by the Great Exhibition of 1851."
            },
            {
              "type": "p",
              "text": "Industrialization spread first to **Belgium**, which had coal, iron and easy access to British expertise. In the **United States**, Samuel Slater – who had worked in English mills – helped set up a water-powered spinning mill in Pawtucket, Rhode Island (1793). **Germany** industrialized rapidly after the customs union (Zollverein, 1834) and especially after unification in 1871."
            },
            {
              "type": "callout",
              "tone": "example",
              "title": "Late-comer advantage",
              "text": "Later industrializers could borrow proven British technology and use state support and big banks, as Germany did, allowing them to catch up quickly."
            }
          ]
        }
      ],
      "comparison": {
        "title": "Pre-industrial vs industrial society",
        "headers": [
          "Aspect",
          "Pre-industrial (before c.1760)",
          "Industrial (by c.1850)"
        ],
        "rows": [
          [
            "Energy",
            "Human and animal muscle, wind, water, wood",
            "Coal and steam power"
          ],
          [
            "Place of work",
            "Home and small workshops (domestic system)",
            "Factories and mills"
          ],
          [
            "Pace of work",
            "Set by tasks and seasons",
            "Set by machines and the clock"
          ],
          [
            "Where people lived",
            "Mostly villages and countryside",
            "Over half in towns (1851 census)"
          ],
          [
            "Transport",
            "Horses, rivers, canals",
            "Railways and steamships"
          ],
          [
            "Social structure",
            "Landowners, tenant farmers, laborers, artisans",
            "Industrialists, middle class, industrial working class"
          ]
        ]
      },
      "takeaways": [
        "Britain industrialized first because cheap coal, high wages, capital, markets and stable institutions made mechanization profitable.",
        "Textiles led: the spinning jenny (c.1764), water frame (1769) and spinning mule (1779) mechanized spinning.",
        "Watt improved, not invented, the steam engine; his separate condenser and rotary motion powered factories anywhere.",
        "Railways from 1825–30 cut costs and drove demand for coal and iron.",
        "Rapid urbanization brought overcrowding and disease, prompting the Factory Acts (1833, 1847) and the Mines Act (1842).",
        "Industry spread to Belgium, the USA and Germany, which used British technology to catch up."
      ],
      "revisionQuestions": [
        "Explain why Britain was the first country to industrialize.",
        "To what extent was the steam engine the most important invention of the Industrial Revolution?",
        "Describe how the factory system changed the lives of workers compared with the domestic system.",
        "How far did the Factory Acts of 1833–1847 improve working conditions?",
        "Explain the impact of railways on the British economy in the period 1825–1850.",
        "Assess the importance of coal in explaining Britain’s industrial lead."
      ],
      "flashcards": [
        {
          "front": "Who invented the spinning jenny and when?",
          "back": "James Hargreaves, c.1764. It let one worker spin several threads at once."
        },
        {
          "front": "What did Arkwright’s water frame do?",
          "back": "Patented 1769, it used water power to spin strong cotton thread, leading to mills like Cromford (1771)."
        },
        {
          "front": "What was Watt’s key improvement to the steam engine?",
          "back": "The separate condenser (patented 1769), which kept the cylinder hot and greatly cut coal use."
        },
        {
          "front": "Why did rotary motion (1781) matter?",
          "back": "It let steam engines turn machinery, so factories no longer needed to be beside rivers."
        },
        {
          "front": "Robert C. Allen’s explanation for Britain first?",
          "back": "High wages plus cheap coal made labor-saving, energy-using machines profitable in Britain."
        },
        {
          "front": "Factory Act 1833 – main terms?",
          "back": "No children under 9 in textile mills; hour limits for under-18s; four inspectors to enforce it."
        },
        {
          "front": "Mines Act 1842?",
          "back": "Banned women, girls and boys under 10 from working underground."
        },
        {
          "front": "First inter-city steam railway?",
          "back": "Liverpool and Manchester Railway, opened 1830."
        },
        {
          "front": "What did the 1851 census reveal?",
          "back": "More than half of Britain’s population lived in towns – a first for a large country."
        },
        {
          "front": "Where did industry spread first in continental Europe?",
          "back": "Belgium, thanks to its coal, iron and access to British expertise."
        }
      ],
      "quiz": [
        {
          "q": "Which invention did James Watt patent in 1769?",
          "options": [
            "The spinning mule",
            "The separate condenser",
            "The flying shuttle",
            "The atmospheric steam engine"
          ],
          "answer": 1,
          "explanation": "Watt’s separate condenser made steam engines far more fuel-efficient. The atmospheric engine was Newcomen’s (1712)."
        },
        {
          "q": "Who invented the spinning jenny?",
          "options": [
            "Richard Arkwright",
            "Samuel Crompton",
            "John Kay",
            "James Hargreaves"
          ],
          "answer": 3,
          "explanation": "James Hargreaves invented the spinning jenny around 1764, allowing one worker to spin several threads at once."
        },
        {
          "q": "What did the 1833 Factory Act do?",
          "options": [
            "Banned children under 9 from textile mills and appointed inspectors",
            "Banned all child labor in Britain",
            "Limited all adult men to 10 hours a day",
            "Banned women from working underground"
          ],
          "answer": 0,
          "explanation": "The 1833 Act banned under-9s from textile mills, limited hours for under-18s and created four inspectors. Women were banned from underground work by the 1842 Mines Act."
        },
        {
          "q": "Which railway, opened in 1830, was the first inter-city line relying entirely on steam locomotives?",
          "options": [
            "Stockton and Darlington",
            "Great Western",
            "Liverpool and Manchester",
            "London and Birmingham"
          ],
          "answer": 2,
          "explanation": "The Liverpool and Manchester Railway opened in 1830; the Stockton and Darlington (1825) was earlier but mainly hauled coal."
        },
        {
          "q": "According to Robert C. Allen, why did Britain industrialize first?",
          "options": [
            "It had the largest population in Europe",
            "High wages and cheap coal made machinery profitable",
            "The government directly owned most factories",
            "It had no access to overseas markets"
          ],
          "answer": 1,
          "explanation": "Allen’s high-wage economy thesis argues that expensive labor and cheap energy encouraged labor-saving, coal-using technology."
        },
        {
          "q": "What did the 1851 census show about Britain?",
          "options": [
            "Most people still worked in farming",
            "London had overtaken Manchester as a cotton center",
            "Railways employed a quarter of the workforce",
            "More than half the population lived in towns"
          ],
          "answer": 3,
          "explanation": "The 1851 census revealed that over half of Britain’s population was urban, a first for a large country."
        }
      ],
      "sources": [
        "Eric Hobsbawm, “Industry and Empire: From 1750 to the Present Day” (1968).",
        "Robert C. Allen, “The British Industrial Revolution in Global Perspective” (Cambridge University Press, 2009).",
        "T. S. Ashton, “The Industrial Revolution, 1760–1830” (Oxford University Press, 1948)."
      ]
    },
    {
      "id": "causes-ww1",
      "title": "Causes of the First World War",
      "subtitle": "Long-term tensions, short-term crises and the July Crisis of 1914",
      "origin": "demo",
      "readMinutes": 13,
      "overview": "The First World War broke out in August 1914 after decades of rising tension among Europe’s great powers. Historians often summarize the long-term causes as MAIN – militarism, alliances, imperialism and nationalism – sharpened by the Anglo-German naval race and a series of crises in Morocco and the Balkans. The assassination of Archduke Franz Ferdinand in Sarajevo on 28 June 1914 triggered the July Crisis, in which ultimatums, mobilizations and the Schlieffen Plan turned a regional quarrel into a continental war within weeks. Who was most to blame remains debated, from Fritz Fischer’s focus on German aims to Christopher Clark’s picture of leaders who “sleepwalked” into war.",
      "keyConcepts": [
        {
          "term": "MAIN",
          "explanation": "Acronym for the long-term causes: Militarism, Alliances, Imperialism, Nationalism."
        },
        {
          "term": "Triple Alliance",
          "explanation": "Germany, Austria-Hungary and Italy (1882), growing out of the Austro-German Dual Alliance of 1879."
        },
        {
          "term": "Triple Entente",
          "explanation": "France, Russia and Britain, linked by the Franco-Russian Alliance (1894), Entente Cordiale (1904) and Anglo-Russian Convention (1907)."
        },
        {
          "term": "July Crisis",
          "explanation": "The diplomatic crisis between the assassination on 28 June and the outbreak of general war in early August 1914."
        },
        {
          "term": "Schlieffen Plan",
          "explanation": "Germany’s war plan to defeat France quickly by invading through Belgium, then turn east against Russia."
        },
        {
          "term": "Fischer thesis",
          "explanation": "Fritz Fischer’s argument (1961) that Germany’s leaders deliberately pursued aims of European domination and bore main responsibility for the war."
        }
      ],
      "sections": [
        {
          "id": "main-causes",
          "heading": "Long-term causes: MAIN",
          "simple": "Before 1914 the great powers built up armies, signed alliances, competed for colonies and were driven by strong national pride. Together these made a big war more likely.",
          "blocks": [
            {
              "type": "callout",
              "tone": "tip",
              "title": "Memory aid: MAIN",
              "text": "Militarism, Alliances, Imperialism, Nationalism – the four long-term causes. Remember the assassination as the “spark” that lit this “powder keg”."
            },
            {
              "type": "list",
              "items": [
                "**Militarism** – large conscript armies, detailed war plans and arms races; military leaders had great influence, especially in Germany.",
                "**Alliances** – Europe split into two armed camps, so a local conflict risked drawing in all the powers.",
                "**Imperialism** – rivalry over colonies and influence, sharpened by Germany’s *Weltpolitik* (“world policy”) from 1897.",
                "**Nationalism** – French desire to recover Alsace-Lorraine (lost in 1871), pan-Slavism in Russia and Serbian nationalism threatening multinational Austria-Hungary."
              ]
            },
            {
              "type": "definition",
              "term": "Weltpolitik",
              "text": "Germany’s policy from 1897 of seeking a global empire, a large navy and a “place in the sun”, which alarmed Britain."
            },
            {
              "type": "p",
              "text": "MAIN is a useful framework, but exam answers should show how the factors **interacted** – for example, how nationalism in the Balkans became dangerous because alliances linked Austria-Hungary and Serbia to bigger powers."
            }
          ]
        },
        {
          "id": "alliances-and-naval-race",
          "heading": "Alliances and the Anglo-German naval race",
          "simple": "Europe divided into two rival blocs. At the same time Britain and Germany raced to build the biggest battleships, which pushed Britain closer to France and Russia.",
          "blocks": [
            {
              "type": "table",
              "title": "The alliance system",
              "headers": [
                "Date",
                "Agreement",
                "Significance"
              ],
              "rows": [
                [
                  "1879",
                  "Dual Alliance (Germany–Austria-Hungary)",
                  "Core of the Central Powers; mutual support against Russia"
                ],
                [
                  "1882",
                  "Triple Alliance (adds Italy)",
                  "Italy’s commitment was weak; it stayed neutral in 1914"
                ],
                [
                  "1894",
                  "Franco-Russian Alliance",
                  "Germany now faced possible war on two fronts"
                ],
                [
                  "1904",
                  "Entente Cordiale (Britain–France)",
                  "Settled colonial disputes; not a military alliance"
                ],
                [
                  "1907",
                  "Anglo-Russian Convention",
                  "Completed the Triple Entente"
                ]
              ]
            },
            {
              "type": "definition",
              "term": "Entente",
              "text": "A friendly understanding between states that settles disputes but, unlike an alliance, does not formally commit them to fight together."
            },
            {
              "type": "p",
              "text": "Under Admiral **Alfred von Tirpitz**, Germany’s Navy Laws (1898 and 1900) aimed to build a fleet that could challenge Britain. Britain answered with **HMS Dreadnought (launched 1906)**, an all-big-gun battleship that made older ships obsolete – and restarted the race on almost equal terms."
            },
            {
              "type": "callout",
              "tone": "example",
              "title": "“We want eight and we won’t wait”",
              "text": "In 1909 British public alarm about German shipbuilding produced this popular slogan, pressing the government to build eight new dreadnoughts. Britain kept a clear naval lead by 1914."
            }
          ]
        },
        {
          "id": "pre-war-crises",
          "heading": "Pre-war crises: Morocco and the Balkans",
          "simple": "Several crises before 1914 tested the alliances. In Morocco, Germany’s pressure pushed Britain and France closer; in the Balkans, Austria-Hungary and Serbia became bitter enemies.",
          "blocks": [
            {
              "type": "list",
              "items": [
                "**First Moroccan Crisis (1905–06)** – Kaiser Wilhelm II visited Tangier (March 1905) to challenge French influence; at the Algeciras Conference (1906) Britain backed France and Germany was isolated.",
                "**Bosnian Crisis (1908–09)** – Austria-Hungary annexed Bosnia-Herzegovina (October 1908), angering Serbia; Russia, unprepared, backed down when Germany supported Austria.",
                "**Second Moroccan (Agadir) Crisis (1911)** – Germany sent the gunboat *Panther* to Agadir; Britain again supported France and Germany gained only a strip of the French Congo.",
                "**Balkan Wars (1912–13)** – Balkan states drove the Ottomans out of most of Europe; Serbia doubled in size, alarming Austria-Hungary."
              ]
            },
            {
              "type": "definition",
              "term": "Powder keg of Europe",
              "text": "A nickname for the Balkans, where declining Ottoman power, rival nationalisms and great-power interests made conflict likely to explode."
            },
            {
              "type": "callout",
              "tone": "example",
              "title": "Lessons learned – the wrong ones",
              "text": "Russia’s humiliation in 1908–09 made it determined not to back down again over Serbia, while Germany concluded that firm support for Austria worked. Both lessons shaped choices in July 1914."
            }
          ]
        },
        {
          "id": "july-crisis",
          "heading": "Sarajevo and the July Crisis",
          "simple": "A Bosnian Serb shot the heir to the Austrian throne in June 1914. Over the next five weeks ultimatums and mobilizations dragged in all the great powers.",
          "blocks": [
            {
              "type": "p",
              "text": "On **28 June 1914** Archduke **Franz Ferdinand**, heir to the Austro-Hungarian throne, and his wife Sophie were shot in Sarajevo by **Gavrilo Princip**, a Bosnian Serb member of the Young Bosnia movement who had been armed with help from the Serbian nationalist secret society the **Black Hand**."
            },
            {
              "type": "table",
              "title": "July Crisis timeline",
              "headers": [
                "Date (1914)",
                "Event",
                "Significance"
              ],
              "rows": [
                [
                  "28 June",
                  "Assassination of Franz Ferdinand in Sarajevo",
                  "Gives Austria-Hungary a reason to crush Serbia"
                ],
                [
                  "5–6 July",
                  "Germany’s “blank check” to Austria-Hungary",
                  "Unconditional German support encourages a hard line"
                ],
                [
                  "23 July",
                  "Austrian ultimatum to Serbia (48 hours)",
                  "Deliberately harsh terms, designed to be hard to accept"
                ],
                [
                  "25 July",
                  "Serbia’s reply accepts most terms; Austria breaks off relations",
                  "Serbia also mobilizes; diplomacy fails"
                ],
                [
                  "28 July",
                  "Austria-Hungary declares war on Serbia",
                  "Local war begins"
                ],
                [
                  "30 July",
                  "Russia orders general mobilization",
                  "Triggers Germany’s war plan"
                ],
                [
                  "1 August",
                  "Germany declares war on Russia",
                  "Local war becomes a great-power war"
                ],
                [
                  "3 August",
                  "Germany declares war on France",
                  "Schlieffen Plan launched"
                ],
                [
                  "4 August",
                  "Germany invades Belgium; Britain declares war on Germany",
                  "Britain cites the 1839 Treaty of London guaranteeing Belgian neutrality"
                ]
              ]
            },
            {
              "type": "definition",
              "term": "Blank check",
              "text": "Germany’s promise on 5–6 July 1914 to support Austria-Hungary whatever action it took against Serbia."
            },
            {
              "type": "quote",
              "text": "The lamps are going out all over Europe; we shall not see them lit again in our life-time.",
              "source": "Sir Edward Grey, British Foreign Secretary, on the eve of war, as recorded in his memoir “Twenty-Five Years” (1925)"
            }
          ]
        },
        {
          "id": "schlieffen-and-debate",
          "heading": "The Schlieffen Plan and the blame debate",
          "simple": "Germany’s plan meant war with Russia automatically meant attacking France through Belgium. Historians still argue whether Germany was mainly to blame or whether all the powers stumbled into war.",
          "blocks": [
            {
              "type": "definition",
              "term": "Schlieffen Plan",
              "text": "Plan devised by Count Alfred von Schlieffen (1905) and modified by Helmuth von Moltke the Younger: defeat France in about six weeks via Belgium, then turn against slower-mobilizing Russia."
            },
            {
              "type": "p",
              "text": "The plan made war **hard to localise**: because Germany had to strike France before Russia was ready, Russian mobilization left German leaders feeling they had to act at once – and invading Belgium brought Britain in."
            },
            {
              "type": "table",
              "title": "Historians’ interpretations",
              "headers": [
                "Interpretation",
                "Key historian(s)",
                "Main argument"
              ],
              "rows": [
                [
                  "War guilt (1919)",
                  "Treaty of Versailles, Article 231",
                  "Germany and its allies held responsible for the war"
                ],
                [
                  "Shared responsibility (1920s–50s)",
                  "e.g. David Lloyd George",
                  "Nations “slithered” into a war none wanted"
                ],
                [
                  "Fischer thesis (1961)",
                  "Fritz Fischer, “Germany’s Aims in the First World War”",
                  "German leaders sought European dominance and deliberately risked war"
                ],
                [
                  "Sleepwalkers (2012)",
                  "Christopher Clark",
                  "Responsibility shared; leaders in all capitals made choices that led to catastrophe"
                ],
                [
                  "Peace that failed (2013)",
                  "Margaret MacMillan",
                  "War was not inevitable; key individuals chose war over other options"
                ]
              ]
            },
            {
              "type": "callout",
              "tone": "tip",
              "title": "Writing a “how far” answer",
              "text": "Weigh long-term causes (MAIN) against short-term triggers (Sarajevo, blank check, mobilizations), then reach a judgment – e.g. structures made war possible, but decisions in July 1914 made it happen."
            }
          ]
        }
      ],
      "comparison": {
        "title": "Triple Alliance vs Triple Entente",
        "headers": [
          "Aspect",
          "Triple Alliance",
          "Triple Entente"
        ],
        "rows": [
          [
            "Members",
            "Germany, Austria-Hungary, Italy",
            "France, Russia, Britain"
          ],
          [
            "Formed",
            "1882 (from 1879 Dual Alliance)",
            "1894–1907 through three separate agreements"
          ],
          [
            "Nature of ties",
            "Formal defensive military alliance",
            "Mix of alliance (Franco-Russian) and looser ententes"
          ],
          [
            "Main strengths",
            "Germany’s powerful army and industry",
            "Britain’s navy, Russia’s manpower, France’s army"
          ],
          [
            "Main weakness",
            "Italy unreliable; Austria-Hungary divided by nationalities",
            "Britain not formally bound to fight"
          ],
          [
            "Position in 1914",
            "Italy stayed neutral; joined the Entente side in 1915",
            "All three at war with Germany by 4 August 1914"
          ]
        ]
      },
      "takeaways": [
        "MAIN – militarism, alliances, imperialism, nationalism – explains the long-term tensions, but the factors worked together.",
        "The Anglo-German naval race, especially after HMS Dreadnought (1906), drove Britain towards France and Russia.",
        "Moroccan (1905–06, 1911) and Balkan crises (1908–09, 1912–13) hardened attitudes and taught dangerous lessons.",
        "The assassination of Franz Ferdinand on 28 June 1914 triggered the July Crisis; the blank check and ultimatum escalated it.",
        "The Schlieffen Plan turned Russian mobilization into war with France and, via Belgium, with Britain.",
        "Blame is debated: Fischer stresses German aims; Clark argues responsibility was shared among all the powers."
      ],
      "revisionQuestions": [
        "To what extent was the alliance system the main cause of the First World War?",
        "Explain why the Balkans were known as the “powder keg of Europe” before 1914.",
        "How far did the Anglo-German naval race damage relations between Britain and Germany?",
        "Explain why the assassination of Franz Ferdinand led to a general European war within six weeks.",
        "“Germany was mainly responsible for the outbreak of war in 1914.” How far do you agree?",
        "Assess the importance of the Schlieffen Plan in turning a Balkan conflict into a world war."
      ],
      "flashcards": [
        {
          "front": "What does MAIN stand for?",
          "back": "Militarism, Alliances, Imperialism, Nationalism – the four long-term causes of the First World War."
        },
        {
          "front": "Members of the Triple Alliance?",
          "back": "Germany, Austria-Hungary and Italy (1882). Italy stayed neutral in 1914."
        },
        {
          "front": "Members of the Triple Entente?",
          "back": "France, Russia and Britain, linked by agreements of 1894, 1904 and 1907."
        },
        {
          "front": "Why was HMS Dreadnought (1906) significant?",
          "back": "Its all-big-gun design made older battleships obsolete and intensified the Anglo-German naval race."
        },
        {
          "front": "What happened at Agadir in 1911?",
          "back": "Germany sent the gunboat Panther; Britain backed France, and Germany gained only part of the French Congo."
        },
        {
          "front": "Who assassinated Franz Ferdinand, and when?",
          "back": "Gavrilo Princip, a Bosnian Serb, in Sarajevo on 28 June 1914."
        },
        {
          "front": "What was the “blank check”?",
          "back": "Germany’s promise (5–6 July 1914) to back Austria-Hungary unconditionally against Serbia."
        },
        {
          "front": "Why did Britain declare war on 4 August 1914?",
          "back": "Germany invaded Belgium, whose neutrality Britain had guaranteed in the 1839 Treaty of London."
        },
        {
          "front": "What is the Fischer thesis?",
          "back": "Fritz Fischer (1961): Germany’s leaders sought European dominance and bore main responsibility for the war."
        },
        {
          "front": "Christopher Clark’s argument in “The Sleepwalkers”?",
          "back": "Responsibility was shared; leaders across Europe made choices that led, without full awareness, to catastrophe."
        }
      ],
      "quiz": [
        {
          "q": "On what date was Archduke Franz Ferdinand assassinated?",
          "options": [
            "4 August 1914",
            "23 July 1914",
            "28 June 1914",
            "28 July 1914"
          ],
          "answer": 2,
          "explanation": "Franz Ferdinand was shot in Sarajevo on 28 June 1914; Austria-Hungary declared war on Serbia exactly a month later."
        },
        {
          "q": "Which country was a member of the Triple Alliance but stayed neutral in 1914?",
          "options": [
            "Italy",
            "Russia",
            "Belgium",
            "Britain"
          ],
          "answer": 0,
          "explanation": "Italy joined Germany and Austria-Hungary in 1882 but stayed neutral in 1914 and joined the Entente side in 1915."
        },
        {
          "q": "What did the Schlieffen Plan aim to do?",
          "options": [
            "Defeat Russia first, then France",
            "Defend Germany’s borders without attacking anyone",
            "Invade Britain by sea",
            "Defeat France quickly via Belgium, then turn on Russia"
          ],
          "answer": 3,
          "explanation": "The plan aimed to knock out France in about six weeks through Belgium before slower-mobilizing Russia was ready."
        },
        {
          "q": "Which event made Britain declare war on Germany on 4 August 1914?",
          "options": [
            "The assassination of Franz Ferdinand",
            "Germany’s invasion of Belgium",
            "Russia’s general mobilization",
            "The sinking of HMS Dreadnought"
          ],
          "answer": 1,
          "explanation": "Britain had guaranteed Belgian neutrality in the 1839 Treaty of London, so the German invasion brought Britain into the war."
        },
        {
          "q": "In which crisis did Austria-Hungary annex Bosnia-Herzegovina?",
          "options": [
            "The First Moroccan Crisis",
            "The Agadir Crisis",
            "The Bosnian Crisis of 1908–09",
            "The Balkan Wars of 1912–13"
          ],
          "answer": 2,
          "explanation": "Austria-Hungary annexed Bosnia-Herzegovina in October 1908, angering Serbia and humiliating Russia, which backed down."
        },
        {
          "q": "Which historian argued that European leaders were “sleepwalkers” who shared responsibility for the war?",
          "options": [
            "Fritz Fischer",
            "Eric Hobsbawm",
            "Margaret MacMillan",
            "Christopher Clark"
          ],
          "answer": 3,
          "explanation": "Christopher Clark’s “The Sleepwalkers” (2012) spreads responsibility across all the powers, in contrast to Fischer’s focus on Germany."
        }
      ],
      "sources": [
        "Christopher Clark, “The Sleepwalkers: How Europe Went to War in 1914” (Allen Lane, 2012).",
        "Margaret MacMillan, “The War That Ended Peace: The Road to 1914” (Profile Books, 2013).",
        "Fritz Fischer, “Germany’s Aims in the First World War” (English translation, 1967; German original “Griff nach der Weltmacht”, 1961)."
      ]
    }
  ]
}
