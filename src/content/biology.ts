import type { Subject } from '../lib/types'

export const biology: Subject = {
  "id": "biology",
  "name": "Biology",
  "tagline": "From the building blocks of life to the energy that powers it.",
  "chapters": [
    {
      "id": "cell-structure",
      "title": "Cell Structure & Function",
      "subtitle": "How cells are built, organized and kept in balance",
      "origin": "demo",
      "readMinutes": 12,
      "overview": "Every living organism is made of one or more cells, the smallest units that show all the properties of life. This chapter compares the two fundamental cell types, prokaryotic and eukaryotic, and tours the organelles that divide labor inside eukaryotic cells. It then examines the plasma membrane through the fluid mosaic model and explains how substances cross it by diffusion, osmosis and active transport. Together these ideas explain why cells are small, how they stay organized, and how they exchange materials with their surroundings.",
      "keyConcepts": [
        {
          "term": "Cell theory",
          "explanation": "All living things are made of cells, the cell is the basic unit of life, and all cells come from pre-existing cells."
        },
        {
          "term": "Prokaryote vs eukaryote",
          "explanation": "Prokaryotic cells lack a nucleus and membrane-bound organelles; eukaryotic cells have both."
        },
        {
          "term": "Organelle",
          "explanation": "A specialized structure inside a cell that performs a particular job, such as the mitochondrion or the Golgi apparatus."
        },
        {
          "term": "Fluid mosaic model",
          "explanation": "The membrane is a fluid phospholipid bilayer with a shifting “mosaic” of proteins, cholesterol and carbohydrates embedded in it."
        },
        {
          "term": "Selective permeability",
          "explanation": "The membrane lets some substances cross freely while restricting or controlling others."
        },
        {
          "term": "Passive vs active transport",
          "explanation": "Passive transport moves substances down their concentration gradient without ATP; active transport moves them against it using energy."
        }
      ],
      "sections": [
        {
          "id": "cell-theory-and-size",
          "heading": "Cell Theory and Cell Size",
          "simple": "All life is built from cells, and new cells only come from old ones. Cells stay small because a small cell has plenty of surface to exchange materials compared with its volume.",
          "blocks": [
            {
              "type": "p",
              "text": "Cell theory grew out of 19th-century microscopy. Matthias Schleiden (plants, 1838) and Theodor Schwann (animals, 1839) proposed that all organisms are made of cells, and Rudolf Virchow (1855) added that **all cells arise from pre-existing cells** (*omnis cellula e cellula*)."
            },
            {
              "type": "list",
              "ordered": true,
              "items": [
                "All living organisms are composed of one or more cells.",
                "The cell is the basic unit of structure and function in living things.",
                "All cells arise from pre-existing cells by division."
              ]
            },
            {
              "type": "definition",
              "term": "Surface-area-to-volume ratio (SA:V)",
              "text": "The amount of cell surface available for exchange relative to the volume of cytoplasm that must be supplied. It falls as a cell grows larger."
            },
            {
              "type": "formula",
              "label": "SA:V for a cube-shaped cell of side length L",
              "expr": "SA : V = 6L² : L³ = 6 / L",
              "note": "Doubling the side length halves the SA:V ratio, so large cells struggle to exchange materials fast enough."
            },
            {
              "type": "callout",
              "tone": "example",
              "title": "Why you are not one giant cell",
              "text": "A 1 µm cube has an SA:V of 6:1, but a 10 µm cube has only 0.6:1. Cells in the small intestine boost their surface area further with finger-like microvilli to absorb nutrients efficiently."
            }
          ]
        },
        {
          "id": "prokaryotic-and-eukaryotic-cells",
          "heading": "Prokaryotic and Eukaryotic Cells",
          "simple": "Bacteria and archaea are simple prokaryotic cells with no nucleus. Plants, animals, fungi and protists are made of larger eukaryotic cells with a nucleus and internal compartments.",
          "blocks": [
            {
              "type": "p",
              "text": "All cells share four features: a **plasma membrane**, **cytoplasm**, **ribosomes** and **DNA**. They differ in how that DNA is housed and whether the interior is divided into membrane-bound compartments."
            },
            {
              "type": "definition",
              "term": "Prokaryotic cell",
              "text": "A cell without a nucleus or membrane-bound organelles; its circular DNA sits in a region called the nucleoid. Found in bacteria and archaea."
            },
            {
              "type": "definition",
              "term": "Eukaryotic cell",
              "text": "A cell whose DNA is enclosed in a nucleus and whose cytoplasm contains membrane-bound organelles. Found in animals, plants, fungi and protists."
            },
            {
              "type": "list",
              "items": [
                "Prokaryotes are typically 0.1–5 µm across; eukaryotic cells are typically 10–100 µm.",
                "Most prokaryotes have a cell wall (peptidoglycan in bacteria) and may have a capsule, flagella, pili and small DNA rings called plasmids.",
                "Prokaryotic ribosomes are smaller (70S) than eukaryotic cytoplasmic ribosomes (80S)."
              ]
            },
            {
              "type": "callout",
              "tone": "tip",
              "title": "Memory aid",
              "text": "“Pro” sounds like “no”: prokaryotes have NO nucleus. “Eu” sounds like “do”: eukaryotes DO have a nucleus."
            }
          ]
        },
        {
          "id": "organelles",
          "heading": "Organelles of the Eukaryotic Cell",
          "simple": "A eukaryotic cell works like a factory with departments: the nucleus stores instructions, ribosomes build proteins, the ER and Golgi process and ship them, and mitochondria supply energy.",
          "blocks": [
            {
              "type": "p",
              "text": "Compartmentalisation lets eukaryotic cells run incompatible reactions side by side. The **endomembrane system** (nuclear envelope, ER, Golgi, lysosomes, vesicles and plasma membrane) works as a production line for proteins and lipids."
            },
            {
              "type": "table",
              "title": "Major organelles and their functions",
              "headers": [
                "Organelle",
                "Structure",
                "Main function"
              ],
              "rows": [
                [
                  "Nucleus",
                  "Double membrane (nuclear envelope) with pores",
                  "Stores DNA; controls gene expression; nucleolus makes ribosomal subunits"
                ],
                [
                  "Ribosome",
                  "rRNA + protein, no membrane",
                  "Synthesises proteins"
                ],
                [
                  "Rough ER",
                  "Membrane sacs studded with ribosomes",
                  "Makes and folds proteins for secretion or membranes"
                ],
                [
                  "Smooth ER",
                  "Tubular membranes, no ribosomes",
                  "Lipid synthesis, detoxification, Ca²⁺ storage"
                ],
                [
                  "Golgi apparatus",
                  "Stack of flattened sacs (cisternae)",
                  "Modifies, sorts and packages proteins into vesicles"
                ],
                [
                  "Mitochondrion",
                  "Double membrane; inner membrane folded into cristae",
                  "Site of aerobic respiration; makes most ATP"
                ],
                [
                  "Chloroplast (plants, algae)",
                  "Double membrane; internal thylakoids",
                  "Site of photosynthesis"
                ],
                [
                  "Lysosome (mainly animals)",
                  "Membrane sac of hydrolytic enzymes",
                  "Digests worn-out organelles and engulfed material"
                ]
              ]
            },
            {
              "type": "definition",
              "term": "Endosymbiotic theory",
              "text": "The idea that mitochondria and chloroplasts descend from free-living prokaryotes engulfed by an ancestral cell; both have their own circular DNA, 70S ribosomes and double membranes."
            },
            {
              "type": "list",
              "items": [
                "Plant cells only: cellulose cell wall, chloroplasts, large central vacuole.",
                "Animal cells only: centrioles (in centrosomes); lysosomes are more prominent.",
                "Both: nucleus, ribosomes, ER, Golgi, mitochondria, cytoskeleton, plasma membrane."
              ]
            },
            {
              "type": "callout",
              "tone": "example",
              "title": "Following an insulin molecule",
              "text": "In pancreatic beta cells, insulin is made on rough-ER ribosomes, modified in the Golgi, packed into secretory vesicles, and released by exocytosis when blood glucose rises."
            }
          ]
        },
        {
          "id": "plasma-membrane",
          "heading": "The Plasma Membrane and the Fluid Mosaic Model",
          "simple": "The cell membrane is a thin, flexible double layer of fat molecules with proteins floating in it. It acts as a gatekeeper, controlling what enters and leaves.",
          "blocks": [
            {
              "type": "p",
              "text": "Phospholipids are **amphipathic**: each has a hydrophilic phosphate head and two hydrophobic fatty-acid tails. In water they self-assemble into a **bilayer**, heads facing the watery fluid on each side and tails hidden in the middle."
            },
            {
              "type": "definition",
              "term": "Fluid mosaic model",
              "text": "Proposed by Singer and Nicolson (1972): the membrane is a fluid bilayer in which lipids and many proteins drift laterally, forming a constantly changing mosaic."
            },
            {
              "type": "list",
              "items": [
                "**Integral (transmembrane) proteins** span the bilayer and form channels, carriers and pumps.",
                "**Peripheral proteins** sit on the surface and act in signaling or anchoring the cytoskeleton.",
                "**Cholesterol** (in animal cells) buffers fluidity, preventing the membrane from becoming too fluid when warm or too rigid when cold.",
                "**Glycoproteins and glycolipids** carry carbohydrate chains used in cell recognition (e.g. blood-group antigens)."
              ]
            },
            {
              "type": "callout",
              "tone": "tip",
              "title": "Remember what crosses easily",
              "text": "Small and non-polar slips through (O₂, CO₂, steroid hormones). Large or charged needs help (glucose, Na⁺, K⁺, Cl⁻)."
            }
          ]
        },
        {
          "id": "membrane-transport",
          "heading": "Membrane Transport: Diffusion, Osmosis and Active Transport",
          "simple": "Things naturally spread from where they are crowded to where they are sparse, which costs the cell nothing. Pushing things the other way, uphill, costs energy in the form of ATP.",
          "blocks": [
            {
              "type": "definition",
              "term": "Diffusion",
              "text": "Net movement of particles from a region of higher concentration to lower concentration, down a concentration gradient, until evenly distributed. Requires no ATP."
            },
            {
              "type": "definition",
              "term": "Osmosis",
              "text": "Diffusion of water across a selectively permeable membrane from a region of lower solute concentration to higher solute concentration, often through aquaporin channels."
            },
            {
              "type": "definition",
              "term": "Active transport",
              "text": "Movement of a substance against its concentration gradient using carrier proteins (pumps) powered by ATP."
            },
            {
              "type": "table",
              "title": "Effect of solutions on an animal cell",
              "headers": [
                "Solution",
                "Solute outside vs inside",
                "Net water movement",
                "Animal cell result"
              ],
              "rows": [
                [
                  "Hypotonic",
                  "Lower outside",
                  "Into cell",
                  "Swells, may lyse (burst)"
                ],
                [
                  "Isotonic",
                  "Equal",
                  "No net movement",
                  "Normal shape"
                ],
                [
                  "Hypertonic",
                  "Higher outside",
                  "Out of cell",
                  "Shrivels (crenation)"
                ]
              ]
            },
            {
              "type": "p",
              "text": "**Facilitated diffusion** is still passive but uses channel or carrier proteins for molecules that cannot cross the bilayer alone, such as glucose or ions. The **sodium–potassium pump** is the classic active transporter: each cycle uses one ATP to pump **3 Na⁺ out and 2 K⁺ in**. Large particles are moved in bulk by **endocytosis** (into the cell) and **exocytosis** (out of the cell), which also require energy."
            },
            {
              "type": "callout",
              "tone": "example",
              "title": "Wilting lettuce",
              "text": "Salted lettuce goes limp because the salty dressing is hypertonic: water leaves its cells by osmosis. Plant cells in hypotonic water instead become turgid, as the cell wall stops them bursting."
            }
          ]
        }
      ],
      "comparison": {
        "title": "Prokaryotic vs eukaryotic cells",
        "headers": [
          "Feature",
          "Prokaryotic",
          "Eukaryotic"
        ],
        "rows": [
          [
            "Nucleus",
            "Absent; DNA in nucleoid",
            "Present; DNA enclosed by nuclear envelope"
          ],
          [
            "Membrane-bound organelles",
            "Absent",
            "Present (mitochondria, ER, Golgi, etc.)"
          ],
          [
            "Typical size",
            "0.1–5 µm",
            "10–100 µm"
          ],
          [
            "DNA",
            "Single circular chromosome, often plasmids",
            "Multiple linear chromosomes with histones"
          ],
          [
            "Ribosomes",
            "70S",
            "80S (70S in mitochondria and chloroplasts)"
          ],
          [
            "Cell wall",
            "Usually present (peptidoglycan in bacteria)",
            "Cellulose in plants, chitin in fungi, absent in animals"
          ],
          [
            "Examples",
            "Bacteria, archaea",
            "Animals, plants, fungi, protists"
          ]
        ]
      },
      "takeaways": [
        "Cell theory: all life is cellular, the cell is the basic unit of life, and cells come only from existing cells.",
        "SA:V falls as cells grow, which limits cell size and explains adaptations like microvilli.",
        "Prokaryotes lack a nucleus and membrane-bound organelles; eukaryotes compartmentalise their functions.",
        "The endomembrane system (ER → Golgi → vesicles) manufactures and ships proteins and lipids.",
        "The fluid mosaic membrane is a phospholipid bilayer with mobile proteins, cholesterol and carbohydrate tags.",
        "Diffusion and osmosis are passive; active transport moves substances against their gradient using ATP."
      ],
      "revisionQuestions": [
        "State the three principles of cell theory and name a scientist associated with each.",
        "Using the SA:V ratio, explain why cells cannot simply keep growing larger.",
        "Compare the structure of a bacterial cell with that of a plant cell.",
        "Trace the route of a secreted protein from its gene to its release from the cell.",
        "Explain why the membrane model is described as both “fluid” and a “mosaic”.",
        "Predict and explain what happens to a red blood cell placed in distilled water."
      ],
      "flashcards": [
        {
          "front": "Three principles of cell theory",
          "back": "All organisms are made of cells; the cell is the basic unit of life; all cells come from pre-existing cells."
        },
        {
          "front": "SA:V of a cube of side L",
          "back": "6L² : L³ = 6/L. It decreases as the cell gets bigger."
        },
        {
          "front": "Where is DNA in a prokaryote?",
          "back": "In the nucleoid, an unenclosed region of cytoplasm, plus small rings called plasmids."
        },
        {
          "front": "Function of the Golgi apparatus",
          "back": "Modifies, sorts and packages proteins and lipids into vesicles for secretion or delivery."
        },
        {
          "front": "Function of the mitochondrion",
          "back": "Site of aerobic respiration (Krebs cycle and electron transport chain); makes most of the cell’s ATP."
        },
        {
          "front": "Evidence for endosymbiotic theory",
          "back": "Mitochondria and chloroplasts have double membranes, their own circular DNA and 70S ribosomes."
        },
        {
          "front": "Role of cholesterol in membranes",
          "back": "Buffers fluidity: stops the membrane becoming too fluid when warm or too rigid when cold."
        },
        {
          "front": "Osmosis",
          "back": "Diffusion of water across a selectively permeable membrane toward the higher solute concentration."
        },
        {
          "front": "Sodium–potassium pump",
          "back": "Active transporter using one ATP to move 3 Na⁺ out of and 2 K⁺ into the cell."
        },
        {
          "front": "Hypertonic solution effect on an animal cell",
          "back": "Water leaves by osmosis and the cell shrivels (crenation)."
        }
      ],
      "quiz": [
        {
          "q": "Which scientist added the principle that all cells arise from pre-existing cells?",
          "options": [
            "Matthias Schleiden",
            "Theodor Schwann",
            "Rudolf Virchow",
            "Robert Hooke"
          ],
          "answer": 2,
          "explanation": "Virchow (1855) contributed omnis cellula e cellula; Schleiden and Schwann proposed that plants and animals are made of cells."
        },
        {
          "q": "If the side length of a cube-shaped cell doubles, its SA:V ratio…",
          "options": [
            "halves",
            "doubles",
            "stays the same",
            "quadruples"
          ],
          "answer": 0,
          "explanation": "For a cube SA:V = 6/L, so doubling L halves the ratio."
        },
        {
          "q": "Which feature is found in prokaryotic cells?",
          "options": [
            "A nuclear envelope",
            "Mitochondria",
            "80S cytoplasmic ribosomes",
            "A nucleoid containing circular DNA"
          ],
          "answer": 3,
          "explanation": "Prokaryotes lack a nucleus and membrane-bound organelles; their circular DNA sits in the nucleoid, and their ribosomes are 70S."
        },
        {
          "q": "Which organelle modifies, sorts and packages proteins into vesicles?",
          "options": [
            "Smooth ER",
            "Golgi apparatus",
            "Lysosome",
            "Nucleolus"
          ],
          "answer": 1,
          "explanation": "The Golgi apparatus receives proteins from the rough ER, modifies them and packages them for delivery or secretion."
        },
        {
          "q": "In the fluid mosaic model, what is the main role of cholesterol in animal cell membranes?",
          "options": [
            "Pumping ions against their gradient",
            "Acting as a recognition tag for blood groups",
            "Buffering membrane fluidity across temperatures",
            "Forming water channels"
          ],
          "answer": 2,
          "explanation": "Cholesterol keeps the membrane from becoming too fluid when warm or too rigid when cold; carbohydrate chains act as recognition tags."
        },
        {
          "q": "The sodium–potassium pump is an example of active transport because it…",
          "options": [
            "moves water toward higher solute concentration",
            "moves ions against their gradients using ATP",
            "lets glucose diffuse through a channel",
            "engulfs large particles in vesicles"
          ],
          "answer": 1,
          "explanation": "It uses one ATP per cycle to move 3 Na⁺ out and 2 K⁺ in, both against their concentration gradients."
        }
      ],
      "sources": [
        "OpenStax Biology 2e (2018), Chapter 4: Cell Structure",
        "OpenStax Biology 2e (2018), Chapter 5: Structure and Function of Plasma Membranes",
        "Singer, S. J. & Nicolson, G. L. (1972). The fluid mosaic model of the structure of cell membranes. Science, 175(4023), 720–731."
      ]
    },
    {
      "id": "photosynthesis-respiration",
      "title": "Photosynthesis & Cellular Respiration",
      "subtitle": "How cells capture light energy and release it as ATP",
      "origin": "demo",
      "readMinutes": 14,
      "overview": "Photosynthesis and cellular respiration are the two great energy pathways of life, and each one’s products are the other’s raw materials. Photosynthesis in chloroplasts uses light energy to turn carbon dioxide and water into glucose and oxygen, via the light-dependent reactions and the Calvin cycle. Cellular respiration breaks glucose back down through glycolysis, the Krebs cycle and the electron transport chain, storing the released energy in ATP. This chapter follows both pathways step by step and contrasts aerobic respiration with anaerobic fermentation.",
      "keyConcepts": [
        {
          "term": "ATP",
          "explanation": "Adenosine triphosphate, the cell’s energy currency; removing its terminal phosphate (ATP → ADP + Pᵢ) releases usable energy."
        },
        {
          "term": "Light-dependent reactions",
          "explanation": "Reactions in the thylakoid membranes that use light to split water, release O₂ and make ATP and NADPH."
        },
        {
          "term": "Calvin cycle",
          "explanation": "Light-independent reactions in the stroma that use ATP and NADPH to fix CO₂ into sugar."
        },
        {
          "term": "Glycolysis",
          "explanation": "Splitting of glucose into two pyruvate molecules in the cytoplasm, with a net gain of 2 ATP and 2 NADH."
        },
        {
          "term": "Electron transport chain & chemiosmosis",
          "explanation": "Electron carriers drive proton pumping across a membrane; protons flow back through ATP synthase to make ATP."
        },
        {
          "term": "Aerobic vs anaerobic",
          "explanation": "Aerobic respiration uses oxygen as the final electron acceptor and yields far more ATP than anaerobic fermentation."
        }
      ],
      "sections": [
        {
          "id": "atp-and-energy",
          "heading": "ATP and the Flow of Energy",
          "simple": "Cells cannot use sugar energy directly; they first convert it into small, rechargeable “batteries” called ATP. Plants make sugar with sunlight, and almost all organisms burn sugar to recharge ATP.",
          "blocks": [
            {
              "type": "definition",
              "term": "ATP (adenosine triphosphate)",
              "text": "A nucleotide made of adenine, ribose and three phosphate groups. Hydrolysis of the terminal phosphate releases energy that powers cellular work."
            },
            {
              "type": "formula",
              "label": "ATP hydrolysis",
              "expr": "ATP + H₂O → ADP + Pᵢ + energy (≈ 30.5 kJ/mol under standard conditions)",
              "note": "Cells constantly regenerate ATP from ADP and Pᵢ, mostly by ATP synthase."
            },
            {
              "type": "p",
              "text": "Energy is also shuttled by **electron carriers**. NAD⁺ and FAD pick up high-energy electrons in respiration to become **NADH** and **FADH₂**; in photosynthesis, NADP⁺ is reduced to **NADPH**. Gaining electrons is **reduction** and losing them is **oxidation**."
            },
            {
              "type": "callout",
              "tone": "tip",
              "title": "OIL RIG",
              "text": "Oxidation Is Loss, Reduction Is Gain (of electrons). In respiration glucose is oxidized to CO₂; in photosynthesis CO₂ is reduced to glucose."
            },
            {
              "type": "callout",
              "tone": "example",
              "title": "How much ATP do you use?",
              "text": "A resting adult turns over roughly their own body weight in ATP every day, yet holds only tens of grams at any moment. ATP is recycled, not stored."
            }
          ]
        },
        {
          "id": "light-dependent-reactions",
          "heading": "Photosynthesis I: The Light-Dependent Reactions",
          "simple": "In the chloroplast’s thylakoid membranes, light energy splits water, releasing oxygen. The captured energy is stored in ATP and NADPH for the next stage.",
          "blocks": [
            {
              "type": "p",
              "text": "Photosynthesis happens in **chloroplasts**. Inside, stacks of disc-shaped **thylakoids** (grana) are surrounded by a fluid called the **stroma**. The light-dependent reactions occur in the thylakoid membranes, where **chlorophyll** absorbs mainly red and blue light and reflects green."
            },
            {
              "type": "definition",
              "term": "Photosystem",
              "text": "A complex of chlorophyll and other pigments around a reaction center that converts light energy into high-energy electrons. Plants use Photosystem II (P680) and Photosystem I (P700)."
            },
            {
              "type": "list",
              "ordered": true,
              "items": [
                "Light excites electrons in **Photosystem II**; water is split (photolysis) to replace them, releasing **O₂** and H⁺.",
                "Electrons pass along an electron transport chain, which pumps H⁺ into the thylakoid space.",
                "H⁺ flows back to the stroma through **ATP synthase**, producing **ATP** (chemiosmosis).",
                "Electrons are re-energised in **Photosystem I** and used to reduce NADP⁺ to **NADPH**."
              ]
            },
            {
              "type": "callout",
              "tone": "example",
              "title": "Where your oxygen comes from",
              "text": "Experiments using the isotope ¹⁸O showed that the O₂ released by plants comes from water, not from CO₂. Every breath you take began as a split water molecule."
            }
          ]
        },
        {
          "id": "calvin-cycle",
          "heading": "Photosynthesis II: The Calvin Cycle",
          "simple": "In the stroma, the plant uses the ATP and NADPH from the light reactions to attach CO₂ from the air to an existing molecule and build sugar.",
          "blocks": [
            {
              "type": "definition",
              "term": "Carbon fixation",
              "text": "Incorporating inorganic CO₂ into an organic molecule. In the Calvin cycle the enzyme RuBisCO joins CO₂ to the 5-carbon sugar RuBP."
            },
            {
              "type": "list",
              "ordered": true,
              "items": [
                "**Fixation:** RuBisCO combines CO₂ with RuBP; the unstable product splits into two 3-carbon molecules (3-PGA).",
                "**Reduction:** ATP and NADPH convert 3-PGA into the 3-carbon sugar G3P.",
                "**Regeneration:** most G3P is recycled, using ATP, to regenerate RuBP so the cycle continues."
              ]
            },
            {
              "type": "p",
              "text": "Three turns of the cycle fix 3 CO₂ and yield **one net G3P**; two G3P can be combined into glucose. Building one glucose therefore takes six turns, consuming **18 ATP and 12 NADPH**."
            },
            {
              "type": "formula",
              "label": "Overall equation for photosynthesis",
              "expr": "6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂",
              "note": "Carbon dioxide is reduced to glucose; water is oxidized to oxygen."
            },
            {
              "type": "callout",
              "tone": "tip",
              "title": "Light-independent, not “dark”",
              "text": "The Calvin cycle does not need light directly, but it depends on ATP and NADPH from the light reactions, so in practice it runs during the day."
            }
          ]
        },
        {
          "id": "glycolysis-and-krebs",
          "heading": "Respiration I: Glycolysis, Link Reaction and Krebs Cycle",
          "simple": "Glucose is first split in half in the cytoplasm, then the pieces are fully taken apart inside mitochondria, releasing CO₂ and loading electron carriers with energy.",
          "blocks": [
            {
              "type": "definition",
              "term": "Glycolysis",
              "text": "An anaerobic pathway in the cytoplasm that splits one glucose (6C) into two pyruvate (3C), giving a net 2 ATP and 2 NADH."
            },
            {
              "type": "p",
              "text": "If oxygen is available, pyruvate enters the **mitochondrial matrix**. In the **link reaction** (pyruvate oxidation) each pyruvate loses one CO₂ and becomes **acetyl-CoA**, producing NADH."
            },
            {
              "type": "definition",
              "term": "Krebs cycle (citric acid cycle)",
              "text": "A cycle in the mitochondrial matrix in which acetyl-CoA joins oxaloacetate to form citrate, which is then oxidized back to oxaloacetate, releasing CO₂."
            },
            {
              "type": "table",
              "title": "Products per glucose molecule",
              "headers": [
                "Stage",
                "Location",
                "ATP (direct)",
                "NADH",
                "FADH₂",
                "CO₂"
              ],
              "rows": [
                [
                  "Glycolysis",
                  "Cytoplasm",
                  "2 (net)",
                  "2",
                  "0",
                  "0"
                ],
                [
                  "Link reaction (×2)",
                  "Mitochondrial matrix",
                  "0",
                  "2",
                  "0",
                  "2"
                ],
                [
                  "Krebs cycle (×2 turns)",
                  "Mitochondrial matrix",
                  "2",
                  "6",
                  "2",
                  "4"
                ]
              ]
            },
            {
              "type": "callout",
              "tone": "example",
              "title": "Where the carbon goes",
              "text": "All six carbons of glucose leave as CO₂ during the link reaction and Krebs cycle. When you lose body fat, most of its mass is breathed out as carbon dioxide."
            }
          ]
        },
        {
          "id": "etc-and-anaerobic",
          "heading": "Respiration II: Electron Transport Chain and Anaerobic Pathways",
          "simple": "The loaded electron carriers deliver their energy to a chain of proteins in the inner mitochondrial membrane, which makes most of the ATP. Without oxygen, cells fall back on fermentation, which yields far less.",
          "blocks": [
            {
              "type": "p",
              "text": "NADH and FADH₂ pass electrons to protein complexes in the **inner mitochondrial membrane** (the cristae). As electrons move down the chain, energy is used to pump H⁺ into the intermembrane space. H⁺ flows back through **ATP synthase**, driving **oxidative phosphorylation**. **Oxygen is the final electron acceptor**, combining with electrons and H⁺ to form water."
            },
            {
              "type": "definition",
              "term": "Chemiosmosis",
              "text": "ATP synthesis driven by the flow of H⁺ down its electrochemical gradient through ATP synthase. It occurs in both mitochondria and chloroplasts."
            },
            {
              "type": "formula",
              "label": "Overall equation for aerobic respiration",
              "expr": "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy (≈ 30–32 ATP)",
              "note": "Older textbooks quote 36–38 ATP; modern estimates are lower because membrane transport and proton leak cost energy."
            },
            {
              "type": "definition",
              "term": "Fermentation",
              "text": "An anaerobic pathway that regenerates NAD⁺ from NADH so glycolysis can continue, yielding only the 2 ATP from glycolysis per glucose."
            },
            {
              "type": "list",
              "items": [
                "**Lactic acid fermentation** (muscle cells, some bacteria): pyruvate → lactate.",
                "**Alcoholic fermentation** (yeast, some plants): pyruvate → ethanol + CO₂."
              ]
            },
            {
              "type": "callout",
              "tone": "example",
              "title": "Sprinting and baking",
              "text": "During a sprint, muscles that run short of oxygen produce lactate for quick ATP. Bread rises because yeast’s alcoholic fermentation releases CO₂ bubbles; the ethanol evaporates in the oven."
            }
          ]
        }
      ],
      "comparison": {
        "title": "Photosynthesis vs cellular respiration",
        "headers": [
          "Feature",
          "Photosynthesis",
          "Cellular respiration"
        ],
        "rows": [
          [
            "Organisms",
            "Plants, algae, cyanobacteria",
            "Nearly all organisms, including plants"
          ],
          [
            "Location (eukaryotes)",
            "Chloroplasts",
            "Cytoplasm and mitochondria"
          ],
          [
            "Reactants",
            "CO₂, H₂O, light energy",
            "C₆H₁₂O₆, O₂"
          ],
          [
            "Products",
            "C₆H₁₂O₆, O₂",
            "CO₂, H₂O, ATP"
          ],
          [
            "Energy change",
            "Stores energy in glucose",
            "Releases energy from glucose as ATP"
          ],
          [
            "Redox",
            "CO₂ reduced, H₂O oxidized",
            "Glucose oxidized, O₂ reduced"
          ],
          [
            "Electron carrier",
            "NADPH",
            "NADH and FADH₂"
          ]
        ]
      },
      "takeaways": [
        "ATP is the universal energy currency; it is constantly recycled from ADP and Pᵢ.",
        "Light-dependent reactions (thylakoids) split water, release O₂ and make ATP and NADPH.",
        "The Calvin cycle (stroma) uses ATP and NADPH to fix CO₂ via RuBisCO into G3P and then glucose.",
        "Respiration runs glycolysis (cytoplasm) → link reaction → Krebs cycle (matrix) → electron transport chain (inner membrane).",
        "Oxygen is the final electron acceptor; aerobic respiration yields about 30–32 ATP per glucose.",
        "Fermentation regenerates NAD⁺ without oxygen, giving only 2 ATP per glucose."
      ],
      "revisionQuestions": [
        "Explain how the products of photosynthesis and respiration form a cycle between them.",
        "Describe the role of water in the light-dependent reactions and identify the source of released O₂.",
        "Outline the three phases of the Calvin cycle and state where the ATP and NADPH come from.",
        "Explain how chemiosmosis generates ATP and name the two organelles where it occurs.",
        "Why does the electron transport chain stop if oxygen is absent, and how does fermentation help?",
        "Compare lactic acid and alcoholic fermentation in terms of products and organisms."
      ],
      "flashcards": [
        {
          "front": "Photosynthesis equation",
          "back": "6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂"
        },
        {
          "front": "Aerobic respiration equation",
          "back": "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy (≈ 30–32 ATP)"
        },
        {
          "front": "Where do the light-dependent reactions occur?",
          "back": "In the thylakoid membranes of the chloroplast."
        },
        {
          "front": "Source of O₂ released in photosynthesis",
          "back": "Water, split by photolysis at Photosystem II."
        },
        {
          "front": "Enzyme that fixes CO₂ in the Calvin cycle",
          "back": "RuBisCO, which joins CO₂ to the 5-carbon sugar RuBP."
        },
        {
          "front": "Net products of glycolysis per glucose",
          "back": "2 pyruvate, 2 ATP (net) and 2 NADH."
        },
        {
          "front": "Where does the Krebs cycle occur?",
          "back": "In the mitochondrial matrix."
        },
        {
          "front": "Final electron acceptor in aerobic respiration",
          "back": "Oxygen, which combines with electrons and H⁺ to form water."
        },
        {
          "front": "Purpose of fermentation",
          "back": "To regenerate NAD⁺ so glycolysis can keep making 2 ATP per glucose without oxygen."
        },
        {
          "front": "Chemiosmosis",
          "back": "ATP made by ATP synthase as H⁺ flows down its gradient across a membrane."
        }
      ],
      "quiz": [
        {
          "q": "Where in the chloroplast does the Calvin cycle take place?",
          "options": [
            "Thylakoid membrane",
            "Thylakoid space",
            "Outer membrane",
            "Stroma"
          ],
          "answer": 3,
          "explanation": "The Calvin cycle runs in the stroma, using ATP and NADPH made in the thylakoid membranes."
        },
        {
          "q": "The oxygen released during photosynthesis comes from…",
          "options": [
            "water",
            "carbon dioxide",
            "glucose",
            "RuBP"
          ],
          "answer": 0,
          "explanation": "Water is split by photolysis at Photosystem II; isotope experiments confirmed O₂ comes from H₂O, not CO₂."
        },
        {
          "q": "What is the net ATP yield of glycolysis per glucose molecule?",
          "options": [
            "0",
            "2",
            "4",
            "32"
          ],
          "answer": 1,
          "explanation": "Glycolysis yields a net gain of 2 ATP and 2 NADH per glucose."
        },
        {
          "q": "Which molecule is the final electron acceptor in the electron transport chain of aerobic respiration?",
          "options": [
            "NAD⁺",
            "Carbon dioxide",
            "Oxygen",
            "Pyruvate"
          ],
          "answer": 2,
          "explanation": "Oxygen accepts electrons at the end of the chain and combines with H⁺ to form water."
        },
        {
          "q": "During the Calvin cycle, RuBisCO catalyzes the…",
          "options": [
            "splitting of water",
            "reduction of NADP⁺",
            "regeneration of ATP",
            "joining of CO₂ to RuBP"
          ],
          "answer": 3,
          "explanation": "RuBisCO carries out carbon fixation by combining CO₂ with the 5-carbon sugar RuBP."
        },
        {
          "q": "What is the main function of fermentation in cells lacking oxygen?",
          "options": [
            "Producing extra ATP in the Krebs cycle",
            "Regenerating NAD⁺ so glycolysis can continue",
            "Releasing oxygen as a by-product",
            "Fixing carbon dioxide into sugars"
          ],
          "answer": 1,
          "explanation": "Fermentation converts NADH back to NAD⁺, allowing glycolysis to keep producing its 2 ATP per glucose."
        }
      ],
      "sources": [
        "OpenStax Biology 2e (2018), Chapter 7: Cellular Respiration",
        "OpenStax Biology 2e (2018), Chapter 8: Photosynthesis",
        "Campbell Biology, 12th ed. (Urry et al., Pearson, 2020), Chapters 9–10"
      ]
    }
  ]
}
