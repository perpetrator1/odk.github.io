/* ==========================================================================
   OpenDataKerala — Listing Search & Filter
   ========================================================================== */

(function () {
  "use strict";

  const CATALOG = {
  "events": [
    {
      "id": "wck-2026",
      "month": "DEC",
      "day": "19",
      "year": "2026",
      "mediaClass": "media media--square",
      "url": "https://meta.wikimedia.org/wiki/WikiConference_Kerala_2026",
      "external": true,
      "img": "assets/event-wck2026.jpg",
      "imgAlt": "Kerala Sahitya Akademi Hall in Thrissur, venue of WikiConference Kerala 2026",
      "title": "WikiConference Kerala 2026",
      "dateText": "19 Dec 2026 · 9:00 AM – 5:00 PM IST",
      "location": "M. T. Hall, Kerala Sahitya Akademi, Thrissur",
      "description": "Fourth edition of WikiConference Kerala supporting the Wikimedia ecosystem in Kerala and the Malayalam language, featuring the theme Folklore and celebrating Malayalam Wikipedia's 24th birthday.",
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://meta.wikimedia.org/wiki/WikiConference_Kerala_2026",
          "external": true,
          "label": "Event Page"
        },
        {
          "className": "pill pill--dark",
          "url": "https://app.makemypass.com/event/wiki-conference-kerala-2026",
          "external": true,
          "label": "Register"
        }
      ],
      "status": "upcoming",
      "types": [
        "Conference"
      ]
    },
    {
      "id": "sotm-2026",
      "month": "NOV",
      "day": "14",
      "year": "2026",
      "mediaClass": "media media--square",
      "url": "https://kerala.stateofthemap.in/",
      "external": true,
      "img": "assets/event-sotm2026.jpg",
      "imgAlt": "Group photo at State of the Map Kerala 2026, Mahatma Gandhi University, Kottayam",
      "title": "State of the Map Kerala 2026",
      "dateText": "14–15 Nov 2026",
      "location": "School of Environmental Sciences, Mahatma Gandhi University, Kottayam",
      "description": "Third regional State of the Map conference hosted by the OpenStreetMap Kerala community under the theme \"From Letters to Roads\", bringing together mappers, developers, researchers, and open data advocates.",
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://kerala.stateofthemap.in/",
          "external": true,
          "label": "Event Page"
        },
        {
          "className": "pill pill--dark",
          "url": "https://wiki.openstreetmap.org/wiki/State_of_the_Map_Kerala_2026",
          "external": true,
          "label": "OSM Wiki"
        }
      ],
      "status": "previous",
      "types": [
        "Conference"
      ]
    },
    {
      "id": "odd-2026",
      "month": "MAR",
      "day": "16",
      "year": "2026",
      "mediaClass": "media media--square",
      "url": "https://meta.wikimedia.org/wiki/Event:Open_Data_Days_2026_at_University_of_Calicut",
      "external": true,
      "img": "assets/event-odd2026.jpg",
      "imgAlt": "Participants at the Open Data for Journalism workshop at University of Calicut",
      "title": "Open Data Days 2026 — Open Data for Journalism",
      "dateText": "16–17 Mar 2026",
      "location": "Department of Journalism & Mass Communication, University of Calicut",
      "description": "Two-day Open Data for Journalism workshop co-organized by Sahya Digital Conservation Foundation, OpenDataKerala, Wikimedians of Kerala User Group, and the University of Calicut.",
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://meta.wikimedia.org/wiki/Event:Open_Data_Days_2026_at_University_of_Calicut",
          "external": true,
          "label": "Event Page"
        },
        {
          "className": "pill pill--dark",
          "url": "assets/event-odd2026-poster.png",
          "external": true,
          "label": "Event Poster"
        }
      ],
      "status": "previous",
      "types": [
        "Open Data Day",
        "Workshop"
      ]
    },
    {
      "id": "wck-2025",
      "month": "DEC",
      "day": "20",
      "year": "2025",
      "mediaClass": "media media--square",
      "url": "https://meta.wikimedia.org/wiki/WikiConference_Kerala_2025",
      "external": true,
      "img": "assets/event-wck2025-session.jpg",
      "imgAlt": "Speaker session at WikiConference Kerala 2025",
      "title": "WikiConference Kerala 2025",
      "dateText": "20 Dec 2025",
      "location": "Kerala Institute of Local Administration (KILA), Mulagunnathukavu, Thrissur",
      "description": "WikiConference Kerala is an initiative to support the Wikimedia Ecosystem in Kerala and the Malayalam Language, held alongside the 23rd birthday celebration of Malayalam Wikipedia.",
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://meta.wikimedia.org/wiki/WikiConference_Kerala_2025",
          "external": true,
          "label": "Event Page"
        },
        {
          "className": "pill pill--dark",
          "url": "posts/wikiconference-kerala-2025.html",
          "external": false,
          "label": "Read Recap"
        }
      ],
      "status": "previous",
      "types": [
        "Conference"
      ]
    },
    {
      "id": "sotm-2025",
      "month": "NOV",
      "day": "15",
      "year": "2025",
      "mediaClass": "media media--poster",
      "url": "https://wiki.openstreetmap.org/wiki/State_of_the_Map_Kerala_2025",
      "external": true,
      "img": "assets/event-sotm2025-poster.jpg",
      "imgAlt": "State of the Map Kerala 2025 event poster",
      "title": "State of the Map Kerala 2025",
      "dateText": "15–16 Nov 2025",
      "location": "Kannur University (Swami Anandatheertha Campus, Payyannur)",
      "description": "An event for mapping enthusiasts, OpenStreetMap contributors, and open data advocates to come together, share experiences, and collaborate.",
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://wiki.openstreetmap.org/wiki/State_of_the_Map_Kerala_2025",
          "external": true,
          "label": "Event Page"
        },
        {
          "className": "pill pill--dark",
          "url": "posts/state-of-the-map-kerala-2025.html",
          "external": false,
          "label": "Read Recap"
        }
      ],
      "status": "previous",
      "types": [
        "Conference"
      ]
    },
    {
      "id": "odd-2025",
      "month": "MAR",
      "day": "22",
      "year": "2025",
      "mediaClass": "media media--poster",
      "url": "https://meta.wikimedia.org/wiki/Event:Open_Data_Days_2025_at_Digital_University_Kerala",
      "external": true,
      "img": "assets/event-odd2025-poster.png",
      "imgAlt": "Open Data Days 2025 Kerala poster",
      "title": "Open Data Days 2025",
      "dateText": "22 Mar 2025",
      "location": "Digital University Kerala, Thiruvananthapuram",
      "description": "Annual event dedicated to raising awareness about open data and encouraging its use across governance, climate action, and disaster resilience.",
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://meta.wikimedia.org/wiki/Event:Open_Data_Days_2025_at_Digital_University_Kerala",
          "external": true,
          "label": "Event Page"
        },
        {
          "className": "pill pill--dark",
          "url": "posts/open-data-days-2025.html",
          "external": false,
          "label": "Read Recap"
        }
      ],
      "status": "previous",
      "types": [
        "Open Data Day"
      ]
    },
    {
      "id": "wck-2024",
      "month": "DEC",
      "day": "28",
      "year": "2024",
      "mediaClass": "media media--square",
      "url": "https://meta.wikimedia.org/wiki/WikiConference_Kerala_2024",
      "external": true,
      "img": "assets/event-wck2024.jpg",
      "imgAlt": "Speaker session at WikiConference Kerala 2024 at KAU Thrissur",
      "title": "WikiConference Kerala 2024",
      "dateText": "28 Dec 2024",
      "location": "College of Climate Change and Environmental Science, KAU, Thrissur",
      "description": "Annual gathering supporting the Wikimedia ecosystem in Kerala and the Malayalam language with talks, workshops, and community collaborations.",
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://meta.wikimedia.org/wiki/WikiConference_Kerala_2024",
          "external": true,
          "label": "Event Page"
        }
      ],
      "status": "previous",
      "types": [
        "Conference",
        "Workshop"
      ]
    },
    {
      "id": "sotm-2024",
      "month": "NOV",
      "day": "16",
      "year": "2024",
      "mediaClass": "media media--poster",
      "url": "https://wiki.openstreetmap.org/wiki/State_of_the_Map_Kerala_2024",
      "external": true,
      "img": "assets/event-sotm2024-poster.jpg",
      "imgAlt": "State of the Map Kerala 2024 event poster",
      "title": "State of the Map Kerala 2024",
      "dateText": "16–17 Nov 2024",
      "location": "KVASU, Pookode, Wayanad",
      "description": "First regional State of the Map Kerala conference bringing together OpenStreetMap contributors, GIS researchers, and open data volunteers.",
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://wiki.openstreetmap.org/wiki/State_of_the_Map_Kerala_2024",
          "external": true,
          "label": "Event Page"
        }
      ],
      "status": "previous",
      "types": [
        "Conference"
      ]
    },
    {
      "id": "wck-2023",
      "month": "DEC",
      "day": "23",
      "year": "2023",
      "mediaClass": "media media--poster",
      "url": "https://meta.wikimedia.org/wiki/WikiConference_Kerala_2023",
      "external": true,
      "img": "assets/event-wck2023-poster.png",
      "imgAlt": "WikiConference Kerala 2023 Malayalam poster",
      "title": "WikiConference Kerala 2023",
      "dateText": "23 Dec 2023",
      "location": "St. Thomas College (Autonomous), Thrissur",
      "description": "Community conference organized to strengthen Wikimedia projects, Malayalam computing, and open knowledge collaborations across Kerala.",
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://meta.wikimedia.org/wiki/WikiConference_Kerala_2023",
          "external": true,
          "label": "Event Page"
        }
      ],
      "status": "previous",
      "types": [
        "Conference"
      ]
    },
    {
      "id": "osm-meetup-2023",
      "month": "NOV",
      "day": "04",
      "year": "2023",
      "mediaClass": "media media--poster",
      "url": "https://wiki.openstreetmap.org/wiki/OSM_Kerala_Community_Meetup_2023",
      "external": true,
      "img": "assets/event-osm-meetup2023.jpg",
      "imgAlt": "OSM Kerala Community Meetup 2023 poster",
      "title": "OSM Kerala Community Meetup 2023",
      "dateText": "04–05 Nov 2023",
      "location": "Kerala Sahitya Academy, Thrissur",
      "description": "Annual meetup of the OpenStreetMap Kerala community featuring mapathons, technical talks, and open geospatial data sprints.",
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://wiki.openstreetmap.org/wiki/OSM_Kerala_Community_Meetup_2023",
          "external": true,
          "label": "Event Page"
        }
      ],
      "status": "previous",
      "types": [
        "Meetup"
      ]
    },
    {
      "id": "wikidata-2023",
      "month": "MAR",
      "day": "27",
      "year": "2023",
      "mediaClass": "media media--poster",
      "url": "https://meta.wikimedia.org/wiki/Wikimedians_of_Kerala/Events/Open_Data_Day_2023/NSS_College_of_Engineering",
      "external": true,
      "img": "assets/event-wikidata2023.png",
      "imgAlt": "Wikidata Hands on Workshop at NSS College of Engineering, Palakkad",
      "title": "Wikidata - Hands on Workshop",
      "dateText": "27 Mar 2023",
      "location": "AR Lab, NSS College of Engineering, Palakkad",
      "description": "A full-day hands-on workshop introducing students and contributors to Wikidata and the importance of structured open data.",
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://meta.wikimedia.org/wiki/Wikimedians_of_Kerala/Events/Open_Data_Day_2023/NSS_College_of_Engineering",
          "external": true,
          "label": "Event Page"
        }
      ],
      "status": "previous",
      "types": [
        "Open Data Day",
        "Workshop"
      ]
    },
    {
      "id": "osm-meetup-2022",
      "month": "JUL",
      "day": "31",
      "year": "2022",
      "mediaClass": "media media--poster",
      "url": "https://wiki.openstreetmap.org/wiki/OSM_Kerala_Community_Meetup_2022",
      "external": true,
      "img": "assets/event-osm-meetup2022.png",
      "imgAlt": "OpenStreetMap Kerala Community Meetup 2022 sticker",
      "title": "OSM Kerala Community Meetup 2022",
      "dateText": "31 Jul 2022",
      "location": "Regional Resource Centre, KITE, Edappalli, Ernakulam",
      "description": "Annual meetup of the OpenStreetMap Kerala community reviewing LSGI boundary datasets, local body mapping, and community tooling.",
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://wiki.openstreetmap.org/wiki/OSM_Kerala_Community_Meetup_2022",
          "external": true,
          "label": "Event Page"
        }
      ],
      "status": "previous",
      "types": [
        "Meetup"
      ]
    },
    {
      "id": "odd-2021",
      "month": "MAR",
      "day": "08",
      "year": "2021",
      "mediaClass": "media media--square",
      "url": "https://www.youtube.com/watch?v=w5S0P8NwyUY&t=1s",
      "external": true,
      "img": "assets/event-odd2021.jpg",
      "imgAlt": "Panel Discussion - Open Data Day 2021 poster",
      "title": "Panel Discussion - Open Data Day 2021",
      "dateText": "8 Mar 2021 · 8:00 PM",
      "location": "Online",
      "description": "OpenDataKerala Community conducted a live panel discussion during OpenData Week 2021 featuring speakers from government, media, biodiversity, and open mapping.",
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://www.youtube.com/watch?v=w5S0P8NwyUY&t=1s",
          "external": true,
          "label": "Event Page"
        },
        {
          "className": "pill pill--dark",
          "url": "posts/panel-discussion-opendata-day-2021.html",
          "external": false,
          "label": "Read Recap"
        }
      ],
      "status": "previous",
      "types": [
        "Open Data Day"
      ]
    }
  ],
  "projects": [
    {
      "id": "kla-2026",
      "featured": true,
      "url": "https://opendatakerala.org/KLA2026/",
      "external": true,
      "img": "assets/project-kla2026.jpg",
      "imgAlt": "Kerala Legislative Assembly Election 2026 Portal preview",
      "title": "Kerala Legislative Assembly Election 2026",
      "description": "Community-driven data portal exploring the 2026 Kerala Legislative Assembly Election—integrating structured candidate registries, voter demographics, interactive constituency maps, and historical election trends from 2011, 2016, and 2021.",
      "tags": [
        "#Election",
        "#Governance",
        "#OpenData"
      ],
      "categories": [
        "Governance & Elections"
      ],
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://opendatakerala.org/KLA2026/",
          "external": true,
          "label": "Visit Page"
        },
        {
          "className": "pill pill--dark",
          "url": "posts/kerala-legislative-assembly-election-2026.html",
          "external": false,
          "label": "Read Blog"
        }
      ]
    },
    {
      "id": "mla-track",
      "featured": false,
      "url": "https://mlatrack.com/",
      "external": true,
      "img": "assets/news-mlatrack.jpg",
      "imgAlt": "Kerala Legislative Assembly chamber",
      "title": "MLA Track",
      "description": "Independent parliamentary informatics platform built by Atyeti Research, Sahya Digital Conservation Foundation, and the OpenDataKerala community to track Assembly questions, debates, attendance, and LAC ADS projects of Kerala MLAs.",
      "tags": [
        "#Governance",
        "#Parliamentary",
        "#CivicTech"
      ],
      "categories": [
        "Governance & Elections"
      ],
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://mlatrack.com/",
          "external": true,
          "label": "Visit Page"
        },
        {
          "className": "pill pill--dark",
          "url": "https://mlatrack.com/about/",
          "external": true,
          "label": "About Project"
        }
      ]
    },
    {
      "id": "theyyam-register",
      "featured": false,
      "url": "https://opendatakerala.org/theyyam/",
      "external": true,
      "img": "assets/project-theyyam.jpg",
      "imgAlt": "Traditional Theyyam ritual performance in North Malabar",
      "title": "Theyyam Register & Calendar",
      "description": "Open cultural inventory and event calendar mapping Theyyam, the intangible cultural heritage and socio-religious ritual of North Malabar, connecting deity forms and kavus with Wikidata records.",
      "tags": [
        "#Heritage",
        "#Wikidata",
        "#Culture"
      ],
      "categories": [
        "Culture & Language",
        "Health & Datasets"
      ],
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://opendatakerala.org/theyyam/",
          "external": true,
          "label": "Visit Page"
        },
        {
          "className": "pill pill--dark",
          "url": "https://github.com/opendatakerala/theyyam-register",
          "external": true,
          "label": "Dataset Repo"
        }
      ]
    },
    {
      "id": "vidyarambham",
      "featured": false,
      "url": "https://opendatakerala.org/vidyarambham/",
      "external": true,
      "img": "assets/project-vidyarambham.jpg",
      "imgAlt": "Digital Vidyarambham Malayalam portal banner",
      "title": "Digital Vidyarambham",
      "description": "Bilingual Malayalam and English web portal where children can digitally trace traditional initiation letters, vowels, and consonants on a tray of rice or sand and generate a downloadable certificate.",
      "tags": [
        "#Malayalam",
        "#Education",
        "#Culture"
      ],
      "categories": [
        "Culture & Language"
      ],
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://opendatakerala.org/vidyarambham/",
          "external": true,
          "label": "Visit Page"
        },
        {
          "className": "pill pill--dark",
          "url": "https://github.com/opendatakerala/vidyarambham",
          "external": true,
          "label": "GitHub"
        }
      ]
    },
    {
      "id": "gazette-explorer",
      "featured": false,
      "url": "https://github.com/opendatakerala/gazette-explorer",
      "external": true,
      "img": "assets/project-gazette.jpg",
      "imgAlt": "Kerala Government Secretariat building in Thiruvananthapuram",
      "title": "Kerala Gazette Knowledge Base",
      "description": "Open data engineering initiative aimed at parsing, indexing, and turning official Kerala Government Gazette notifications into searchable, structured, and machine-readable records.",
      "tags": [
        "#Governance",
        "#Gazette",
        "#OpenData"
      ],
      "categories": [
        "Governance & Elections",
        "Health & Datasets"
      ],
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://github.com/opendatakerala/gazette-explorer",
          "external": true,
          "label": "GitHub"
        }
      ]
    },
    {
      "id": "lsg-2025",
      "featured": false,
      "url": "https://opendatakerala.org/LSG2025/",
      "external": true,
      "img": "assets/project-lsg2025.png",
      "imgAlt": "Kerala Local Self Government Elections 2025 interactive map",
      "title": "LSG Elections 2025",
      "description": "Interactive open election dashboard and GIS map visualizing Kerala Local Self Government (LSG) Election 2025 results across 941 Grama Panchayats, 86 Municipalities, and 6 Corporations.",
      "tags": [
        "#Election",
        "#LSGI",
        "#Governance"
      ],
      "categories": [
        "Governance & Elections",
        "Maps & Geospatial"
      ],
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://opendatakerala.org/LSG2025/",
          "external": true,
          "label": "Visit Page"
        },
        {
          "className": "pill pill--dark",
          "url": "https://github.com/opendatakerala/LSG2025",
          "external": true,
          "label": "GitHub"
        }
      ]
    },
    {
      "id": "sarvavijnanakosam",
      "featured": false,
      "url": "https://opendatakerala.org/sarvavijnanakosam/",
      "external": true,
      "img": "assets/project-sarva.jpg",
      "imgAlt": "State Central Library building in Thiruvananthapuram",
      "title": "Sarvavijnanakosam",
      "description": "Open title index and static mobile-friendly mirror of Sarvavijnanakosam, published by the State Institute of Encyclopaedic Publications under the Department of Cultural Affairs, Government of Kerala.",
      "tags": [
        "#Malayalam",
        "#Encyclopaedia",
        "#OpenKnowledge"
      ],
      "categories": [
        "Culture & Language"
      ],
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://opendatakerala.org/sarvavijnanakosam/",
          "external": true,
          "label": "Visit Page"
        },
        {
          "className": "pill pill--dark",
          "url": "https://github.com/opendatakerala/sarvavijnanakosam",
          "external": true,
          "label": "GitHub"
        }
      ]
    },
    {
      "id": "map-kerala",
      "featured": false,
      "url": "https://map.opendatakerala.org",
      "external": true,
      "img": "assets/project-mapkerala.jpg",
      "imgAlt": "OpenStreetMap and OpenDataKerala contributors discussing Map Kerala",
      "title": "Map Kerala",
      "description": "LSG-level open geospatial portal built on OpenStreetMap and Wikidata, offering downloadable maps and structured local body data across Kerala.",
      "tags": [
        "#OpenStreetMap",
        "#Geospatial",
        "#LSGI"
      ],
      "categories": [
        "Maps & Geospatial"
      ],
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://map.opendatakerala.org",
          "external": true,
          "label": "Visit Page"
        },
        {
          "className": "pill pill--dark",
          "url": "posts/map-kerala-launched.html",
          "external": false,
          "label": "Read Blog"
        }
      ]
    },
    {
      "id": "ogd-portal",
      "featured": false,
      "url": "https://ogd.iitpkd.ac.in/",
      "external": true,
      "img": "assets/project-ogd.jpg",
      "imgAlt": "Participants mapping Pudussery Panchayat during OGD Portal workshop",
      "title": "OGD Portal — Pudussery Mapping",
      "description": "Open mapping initiative by IIT Palakkad Social Outreach and Unnat Bharat Abhiyan in association with OpenDataKerala volunteers to map Pudussery Grama Panchayat on OpenStreetMap and Wikidata.",
      "tags": [
        "#OpenStreetMap",
        "#Academic",
        "#Mapping"
      ],
      "categories": [
        "Maps & Geospatial"
      ],
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://ogd.iitpkd.ac.in/",
          "external": true,
          "label": "Visit Page"
        },
        {
          "className": "pill pill--dark",
          "url": "https://iitpkd.ac.in/news/iit-palakkad-unnat-bharat-abhiyan-facilitates-community-driven-mapping-project-pudussery-gram",
          "external": true,
          "label": "Read Story"
        }
      ]
    },
    {
      "id": "unroll-kerala",
      "featured": false,
      "url": "https://opendatakerala.org/unroll/",
      "external": true,
      "img": "assets/project-unroll.jpg",
      "imgAlt": "KSRTC public transport bus in Kerala",
      "title": "Unroll Kerala",
      "description": "Public transportation route explorer built on OpenStreetMap transit relations, enabling citizens to inspect bus routes, stops, and schedules across Kerala.",
      "tags": [
        "#Transit",
        "#OpenStreetMap",
        "#Mobility"
      ],
      "categories": [
        "Maps & Geospatial"
      ],
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://opendatakerala.org/unroll/",
          "external": true,
          "label": "Visit Page"
        },
        {
          "className": "pill pill--dark",
          "url": "https://github.com/opendatakerala/unroll",
          "external": true,
          "label": "GitHub"
        }
      ]
    },
    {
      "id": "kerala-panchayaths",
      "featured": false,
      "url": "https://opendatakerala.org/Panchayat/",
      "external": true,
      "img": "assets/project-panchayat.jpg",
      "imgAlt": "Community volunteers collaborating on Kerala Panchayat mapping",
      "title": "Kerala Panchayaths",
      "description": "Dashboard providing an instant overview of Grama Panchayats across Kerala powered by Wikidata, cross-referenced with LSG, LGD, and State Election Commission codes.",
      "tags": [
        "#Wikidata",
        "#LSGI",
        "#Governance"
      ],
      "categories": [
        "Governance & Elections",
        "Maps & Geospatial"
      ],
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://opendatakerala.org/Panchayat/",
          "external": true,
          "label": "Visit Page"
        },
        {
          "className": "pill pill--dark",
          "url": "https://github.com/opendatakerala/Panchayat",
          "external": true,
          "label": "GitHub"
        }
      ]
    },
    {
      "id": "kerala-covid-vaccination",
      "featured": false,
      "url": "https://github.com/opendatakerala/Covid-Vaccination",
      "external": true,
      "img": "assets/project-covid.jpg",
      "imgAlt": "COVID-19 medical outreach in Kerala",
      "title": "Kerala Covid Vaccination",
      "description": "Open historical COVID-19 vaccination dataset for Kerala state and districts compiled from the CoWIN dashboard in CSV format and Wikimedia Commons tabular data.",
      "tags": [
        "#Health",
        "#Covid19",
        "#Dataset"
      ],
      "categories": [
        "Health & Datasets"
      ],
      "actions": [
        {
          "className": "pill pill--primary",
          "url": "https://github.com/opendatakerala/Covid-Vaccination",
          "external": true,
          "label": "GitHub"
        },
        {
          "className": "pill pill--dark",
          "url": "posts/releasing-historical-covid-19-vaccination.html",
          "external": false,
          "label": "Read Blog"
        }
      ]
    }
  ],
  "blogs": [
    {
      "featured": true,
      "date": "April 21, 2026",
      "year": "2026",
      "author": "Athul R T",
      "authorImg": "assets/author-athul.jpg",
      "title": "Sruthi Chandran elected as the Debian Project Leader",
      "url": "posts/sruthi-chandran-debian-project-leader.html",
      "description": "Sruthi Chandran was elected as the Debian Project Leader in the recent election, becoming the first woman and first Asian to hold this position.",
      "img": "assets/blog-sruthi-dpl.jpg",
      "imgAlt": "Sruthi Chandran speaking at DebConf19",
      "tags": [
        "#OpenData",
        "#OpenDataKerala",
        "#Debian",
        "#FSCI",
        "#KeralaFOSS"
      ],
      "topics": [
        "Open Data & Policy",
        "FOSS & Community"
      ]
    },
    {
      "featured": false,
      "date": "April 3, 2026",
      "year": "2026",
      "author": "Athul R T",
      "authorImg": "assets/author-athul.jpg",
      "title": "Kerala Legislative Assembly Election 2026",
      "url": "posts/kerala-legislative-assembly-election-2026.html",
      "description": "Explore the Kerala Assembly Election 2026 Portal by the OpenDataKerala Community. Built as a community-driven open data initiative, it transforms complex election information into transparent, accessible, and reusable knowledge.",
      "img": "assets/project-kla2026.jpg",
      "imgAlt": "Kerala Legislative Assembly Election 2026 Portal poster",
      "tags": [
        "#OpenData",
        "#OpenDataKerala",
        "#Election",
        "#Governance"
      ],
      "topics": [
        "Open Data & Policy",
        "LSGI & Governance"
      ]
    },
    {
      "featured": false,
      "date": "December 10, 2025",
      "year": "2025",
      "author": "Athul R T",
      "authorImg": "assets/author-athul.jpg",
      "title": "WikiConference Kerala 2025",
      "url": "posts/wikiconference-kerala-2025.html",
      "description": "WikiConference Kerala is an initiative to support the Wikimedia Ecosystem in Kerala and the Malayalam Language, held on 20 December 2025 at KILA, Thrissur alongside Malayalam Wikipedia's 23rd birthday celebration.",
      "img": "assets/event-wck2025.jpg",
      "imgAlt": "WikiConference Kerala 2025 banner",
      "tags": [
        "#OpenData",
        "#OpenDataKerala",
        "#WikiConferenceKerala",
        "#WCK"
      ],
      "topics": [
        "Open Data & Policy",
        "Wikidata & Wikimedia"
      ]
    },
    {
      "featured": false,
      "date": "November 1, 2025",
      "year": "2025",
      "author": "Athul R T",
      "authorImg": "assets/author-athul.jpg",
      "title": "State of the Map Kerala 2025",
      "url": "posts/state-of-the-map-kerala-2025.html",
      "description": "The second edition of State of the Map Kerala and fourth OpenStreetMap Kerala community meetup on Nov 15–16, 2025 at Kannur University, Payyannur.",
      "img": "assets/event-sotm2025.jpg",
      "imgAlt": "Session at State of the Map Kerala 2025 at Kannur University",
      "tags": [
        "#OpenData",
        "#OpenDataKerala",
        "#OpenStreetMap"
      ],
      "topics": [
        "Open Data & Policy",
        "OpenStreetMap & Maps"
      ]
    },
    {
      "featured": false,
      "date": "March 18, 2025",
      "year": "2025",
      "author": "Athul R T",
      "authorImg": "assets/author-athul.jpg",
      "title": "Open Data Days 2025",
      "url": "posts/open-data-days-2025.html",
      "description": "Open Data Days Kerala 2025 on March 22, 2025 at Digital University Kerala, Thiruvananthapuram under the global theme \"Open Data to Tackle the Polycrisis\".",
      "img": "assets/event-odd2025.jpg",
      "imgAlt": "Opening address at Open Data Days 2025 at Digital University Kerala",
      "tags": [
        "#OpenData",
        "#OpenDataKerala",
        "#OpenDataDay"
      ],
      "topics": [
        "Open Data & Policy"
      ]
    },
    {
      "featured": false,
      "date": "September 12, 2024",
      "year": "2024",
      "author": "Athul R T",
      "authorImg": "assets/author-athul.jpg",
      "title": "IndiaFOSS 4.0 : OpenDataKerala Stall",
      "url": "posts/indiafoss-4-opendatakerala-stall.html",
      "description": "OpenDataKerala set up a community booth at the 4th edition of IndiaFOSS at NIMHANS Convention Centre, Bengaluru to showcase Kerala's open data and OpenStreetMap projects.",
      "img": "assets/blog-indiafoss.jpg",
      "imgAlt": "OpenDataKerala and Wikimedians of Kerala booth at IndiaFOSS 4.0 in Bengaluru",
      "tags": [
        "#OpenData",
        "#OpenDataKerala",
        "#IndiaFOSS"
      ],
      "topics": [
        "Open Data & Policy",
        "FOSS & Community"
      ]
    },
    {
      "featured": false,
      "date": "August 28, 2024",
      "year": "2024",
      "author": "Jinoy Tom Jacob",
      "authorImg": "assets/author-jinoy.jpg",
      "title": "Open Data Kerala Showcased at Wikimania 2024 in Poland",
      "url": "posts/odk-showcased-at-wikimania-2024.html",
      "description": "Representing the Open Data Kerala community at the 19th edition of Wikimania in Katowice, Poland, Jinoy Tom Jacob presented a poster showcasing ODK's portals, datasets, and institutional partnerships.",
      "img": "assets/blog-wikimania2024.jpg",
      "imgAlt": "Jinoy Tom Jacob presenting the Open Data Kerala poster at Wikimania 2024 in Katowice, Poland",
      "tags": [
        "#OpenStreetMap",
        "#KeralaMap",
        "#Wikimania",
        "#Wikidata",
        "#Commons",
        "#Wikipedia"
      ],
      "topics": [
        "OpenStreetMap & Maps",
        "Wikidata & Wikimedia"
      ]
    },
    {
      "featured": false,
      "date": "August 12, 2024",
      "year": "2024",
      "author": "Athul R T",
      "authorImg": "assets/author-athul.jpg",
      "title": "Kollam Asramam Ground Mapathon & Photowalk",
      "url": "posts/kollam-asramam-ground-mapathon-photowalk.html",
      "description": "As part of OpenStreetMap's 20th birthday, OSM and Wikimedia volunteers organized a mapathon and photowalk to document Asramam Maidan, Adventure Park, and heritage landmarks in Kollam.",
      "img": "assets/blog-asramam-photo.jpg",
      "imgAlt": "Asramam Ground in Kollam documented during the mapathon and photowalk",
      "tags": [
        "#OpenStreetMap",
        "#KeralaMap",
        "#OSMKerala",
        "#Wikidata",
        "#Commons",
        "#OpenDataKerala"
      ],
      "topics": [
        "Open Data & Policy",
        "OpenStreetMap & Maps",
        "Wikidata & Wikimedia"
      ]
    },
    {
      "featured": false,
      "date": "August 8, 2024",
      "year": "2024",
      "author": "Athul R T",
      "authorImg": "assets/author-athul.jpg",
      "title": "OpenStreetMap 20th Anniversary and Kole Mapping Initiative - Review and Consultation",
      "url": "posts/osm-20th-anniversary-kole-mapping.html",
      "description": "A public review and consultation for mapping the Thrissur–Ponnani Kole Wetlands Ramsar site on OpenStreetMap, held at Puzhakkal Library in Thrissur.",
      "img": "assets/blog-kole.png",
      "imgAlt": "Kole Wetlands mapping initiative review and consultation banner",
      "tags": [
        "#OpenStreetMap",
        "#KeralaMap",
        "#OSMKerala",
        "#Wikidata"
      ],
      "topics": [
        "OpenStreetMap & Maps",
        "Wikidata & Wikimedia"
      ]
    },
    {
      "featured": false,
      "date": "July 29, 2024",
      "year": "2024",
      "author": "Naveen Francis",
      "authorImg": "assets/author-naveen.jpg",
      "title": "Stakeholders’ Workshop for Government Data Ecosystem",
      "url": "posts/stakeholders-workshop-government-data-ecosystem.html",
      "description": "Naveen Francis represented OpenDataKerala at the Open Government Data Platform India Stakeholders' Workshop at India Habitat Centre, New Delhi on July 26, 2024.",
      "img": "assets/blog-stakeholders.jpg",
      "imgAlt": "Naveen Francis representing OpenDataKerala at the OGD Stakeholders' Workshop in New Delhi",
      "tags": [
        "#OpenData",
        "#OSMKerala",
        "#OSMIndia",
        "#OpenDataKerala"
      ],
      "topics": [
        "Open Data & Policy",
        "OpenStreetMap & Maps"
      ]
    },
    {
      "featured": false,
      "date": "July 12, 2024",
      "year": "2024",
      "author": "Jaisen Nedumpala",
      "authorImg": "assets/author-jaisen.jpg",
      "title": "Ward Level Mapping - Meeting with State Election Commission",
      "url": "posts/ward-level-mapping-state-election-commission.html",
      "description": "Jaisen Nedumpala shares notes from the Kerala State Election Commission's workshop on digital ward boundary mapping and advocating for permissive open data licenses.",
      "img": "assets/blog-sec-wardmap.jpg",
      "imgAlt": "Jaisen Nedumpala speaking at the Kerala State Election Commission ward mapping workshop",
      "tags": [
        "#OpenData",
        "#LSGI",
        "#Mapping"
      ],
      "topics": [
        "Open Data & Policy",
        "OpenStreetMap & Maps",
        "LSGI & Governance"
      ]
    },
    {
      "featured": false,
      "date": "February 28, 2024",
      "year": "2024",
      "author": "Open Data Observer",
      "authorImg": "assets/author-odk.svg",
      "title": "Open Data Day 2024 celebration in Kerala",
      "url": "posts/open-data-day-2024.html",
      "description": "Open Data Day 2024 celebration in Kerala organized by the OpenDataKerala community.",
      "img": null,
      "imgAlt": null,
      "tags": [
        "#ODK",
        "#OpenDataDay"
      ],
      "topics": [
        "Open Data & Policy"
      ]
    },
    {
      "featured": false,
      "date": "January 7, 2023",
      "year": "2023",
      "author": "Naveen Francis",
      "authorImg": "assets/author-naveen.jpg",
      "title": "Round Table on Open Data Ecosystem in India",
      "url": "posts/round-table-open-data-ecosystem-india.html",
      "description": "OpenDataKerala founding member Naveen Francis joined policy researchers and open data leaders at ISB Hyderabad for a roundtable powered by the India Data Portal.",
      "img": "assets/blog-roundtable.jpg",
      "imgAlt": "Public Policy Dialogues Roundtable on Open Data Ecosystem in India at ISB Hyderabad",
      "tags": [
        "#OpenData",
        "#PublicPolicy"
      ],
      "topics": [
        "Open Data & Policy"
      ]
    },
    {
      "featured": false,
      "date": "November 1, 2021",
      "year": "2021",
      "author": "Open Data Observer",
      "authorImg": "assets/author-odk.svg",
      "title": "Map Kerala Launched",
      "url": "posts/map-kerala-launched.html",
      "description": "MapKerala Portal Alpha Version launched on November 1, 2021—a gateway to open geospatial map data of Kerala's local bodies.",
      "img": "assets/blog-map-kerala-launch.png",
      "imgAlt": "MapKerala Alpha launch poster by OpenDataKerala",
      "tags": [
        "#MapKerala",
        "#ODK",
        "#LSGI"
      ],
      "topics": [
        "Open Data & Policy",
        "OpenStreetMap & Maps",
        "LSGI & Governance"
      ]
    },
    {
      "featured": false,
      "date": "September 7, 2021",
      "year": "2021",
      "author": "Jaisen Nedumpala",
      "authorImg": "assets/author-jaisen.jpg",
      "title": "Nipah 2021 Epicentre - 3 Kilometers Buffer Zone Map",
      "url": "posts/nipah-2021-buffer-zone-map.html",
      "description": "How open ward boundary data on OpenStreetMap and QGIS enabled rapid creation of an actionable 3 km containment buffer zone map during the 2021 Kozhikode Nipah outbreak.",
      "img": "assets/blog-nipah-map.jpg",
      "imgAlt": "3 kilometers buffer zone map around the 2021 Nipah outbreak epicentre in Kozhikode",
      "tags": [
        "#Nipah",
        "#OSMKerala",
        "#OpenStreetMap"
      ],
      "topics": [
        "OpenStreetMap & Maps",
        "Health & COVID-19"
      ]
    },
    {
      "featured": false,
      "date": "August 15, 2021",
      "year": "2021",
      "author": "Open Data Observer",
      "authorImg": "assets/author-odk.svg",
      "title": "ODK Logo Release",
      "url": "posts/odk-logo-release.html",
      "description": "Celebrating Independence Day 2021 by releasing the official OpenDataKerala identity—combining the Malayalam letter ക (Ka) with an open padlock, designed by Ark Arjun.",
      "img": "assets/blog-odk-logo.png",
      "imgAlt": "OpenDataKerala logo concept sheet showing Malayalam letter Ka, lock, and color palette",
      "tags": [
        "#ODK",
        "#Branding"
      ],
      "topics": [
        "Open Data & Policy"
      ]
    },
    {
      "featured": false,
      "date": "August 10, 2021",
      "year": "2021",
      "author": "Open Data Observer",
      "authorImg": "assets/author-odk.svg",
      "title": "Releasing Historical Covid-19 Vaccination",
      "url": "posts/releasing-historical-covid-19-vaccination.html",
      "description": "Open Data Kerala released historical state and district-level COVID-19 vaccination datasets sourced from the CoWIN dashboard in CSV and Wikimedia Commons tabular formats.",
      "img": null,
      "imgAlt": null,
      "tags": [
        "#Covid19",
        "#OpenData",
        "#Wikidata"
      ],
      "topics": [
        "Open Data & Policy",
        "Wikidata & Wikimedia",
        "Health & COVID-19"
      ]
    },
    {
      "featured": false,
      "date": "July 15, 2021",
      "year": "2021",
      "author": "Open Data Observer",
      "authorImg": "assets/author-odk.svg",
      "title": "OpenStreetMap and OpenData for Better Governance",
      "url": "posts/openstreetmap-opendata-better-governance.html",
      "description": "Community Clubhouse discussion held on July 17, 2021 exploring how OpenStreetMap and open data strengthen local governance in Kerala.",
      "img": null,
      "imgAlt": null,
      "tags": [
        "#OpenData",
        "#OpenStreetMap",
        "#Governance"
      ],
      "topics": [
        "Open Data & Policy",
        "OpenStreetMap & Maps",
        "LSGI & Governance"
      ]
    },
    {
      "featured": false,
      "date": "March 10, 2021",
      "year": "2021",
      "author": "Open Data Observer",
      "authorImg": "assets/author-odk.svg",
      "title": "Panel Discussion - OpenData Day 2021",
      "url": "posts/panel-discussion-opendata-day-2021.html",
      "description": "OpenDataKerala's OpenData Week 2021 panel discussion brought together government data officials, journalists, researchers, and biodiversity and mapping communities.",
      "img": null,
      "imgAlt": null,
      "tags": [
        "#OpenData",
        "#OpenDataDay"
      ],
      "topics": [
        "Open Data & Policy"
      ]
    },
    {
      "featured": false,
      "date": "November 25, 2020",
      "year": "2020",
      "author": "Open Data Observer",
      "authorImg": "assets/author-odk.svg",
      "title": "COVID-19 Testing Centres of Kerala Mapped",
      "url": "posts/covid-19-testing-centres-kerala-mapped.html",
      "description": "OpenDataKerala geocoded and released an open dataset of 626 COVID-19 testing labs across Kerala—liberating DHS PDF listings into CSV, GeoJSON, Shapefile, and KML formats.",
      "img": "assets/blog-covid-labs.png",
      "imgAlt": "Interactive map visualization of 626 COVID-19 testing labs across Kerala",
      "tags": [
        "#Covid19",
        "#LSGI",
        "#OSMKerala"
      ],
      "topics": [
        "OpenStreetMap & Maps",
        "LSGI & Governance",
        "Health & COVID-19"
      ]
    },
    {
      "featured": false,
      "date": "October 31, 2020",
      "year": "2020",
      "author": "Open Data Observer",
      "authorImg": "assets/author-odk.svg",
      "title": "Releasing LSGI Kerala Map Data",
      "url": "posts/releasing-lsgi-kerala-map-data.html",
      "description": "OSM Kerala Community completed and released free boundary map datasets for all Local Self-Government Institutions (LSGIs) in Kerala in GeoJSON, KML, and Shapefile formats.",
      "img": "assets/blog-lsgi-map.jpg",
      "imgAlt": "LSGI boundary map of Kerala with national highways visualized by Arjun Gangadharan",
      "tags": [
        "#OpenStreetMap",
        "#KeralaMap",
        "#Geospatial",
        "#LSGI",
        "#OSMKerala",
        "#Wikidata"
      ],
      "topics": [
        "OpenStreetMap & Maps",
        "LSGI & Governance",
        "Wikidata & Wikimedia"
      ]
    }
  ]
};

  const EMPTY_MESSAGES = {
    events: "No matching events found.",
    projects: "No matching projects found.",
    blogs: "No matching blog posts found."
  };

  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/\s+/g, " ")
      .trim();
  }

  function matchesQuery(fields, query) {
    const cleaned = normalizeText(query);
    if (!cleaned) return true;
    const haystack = normalizeText(fields.join(" "));
    return cleaned.split(" ").every(function (token) {
      return haystack.indexOf(token) !== -1;
    });
  }

  function uniqueByFreq(items, accessor) {
    const counts = Object.create(null);
    items.forEach(function (item) {
      accessor(item).forEach(function (val) {
        if (val) counts[val] = (counts[val] || 0) + 1;
      });
    });
    return Object.keys(counts).sort(function (a, b) {
      if (counts[b] !== counts[a]) return counts[b] - counts[a];
      return a.localeCompare(b);
    });
  }

  function uniqueDescending(items, accessor) {
    const seen = Object.create(null);
    items.forEach(function (item) {
      const val = accessor(item);
      if (val) seen[val] = true;
    });
    return Object.keys(seen).sort(function (a, b) {
      return Number(b) - Number(a);
    });
  }

  const BLOG_TOPICS = [
    { label: "Open Data", topic: "Open Data & Policy" },
    { label: "OpenStreetMap", topic: "OpenStreetMap & Maps" },
    { label: "LSGI", topic: "LSGI & Governance" },
    { label: "Wikidata", topic: "Wikidata & Wikimedia" },
    { label: "Health", topic: "Health & COVID-19" },
    { label: "FOSS", topic: "FOSS & Community" }
  ];

  const PROJECT_QUICK_TAGS = [
    "#Governance",
    "#OpenStreetMap",
    "#LSGI",
    "#Election",
    "#Wikidata",
    "#Culture",
    "#Malayalam",
    "#Health",
    "#Transit"
  ];

  const CONFIGS = {
    events: {
      items: CATALOG.events,
      chipsKey: "kind",
      chips: ["All", "Upcoming", "Conference", "Open Data Day", "Workshop", "Meetup"],
      selects: [
        {
          key: "year",
          label: "Filter by year",
          defaultLabel: "All years",
          options: uniqueDescending(CATALOG.events, function (e) { return e.year; })
        }
      ],
      matches: function (item, state) {
        if (state.filters.kind === "Upcoming" && item.status !== "upcoming") return false;
        if (state.filters.kind && state.filters.kind !== "Upcoming" && item.types.indexOf(state.filters.kind) === -1) return false;
        if (state.filters.year && item.year !== state.filters.year) return false;
        return matchesQuery(
          [item.title, item.description, item.location, item.dateText, item.year, item.month, item.status].concat(item.types),
          state.query
        );
      }
    },
    projects: {
      items: CATALOG.projects,
      chipsKey: "tag",
      chips: ["All"].concat(PROJECT_QUICK_TAGS),
      selects: [],
      matches: function (item, state) {
        if (state.filters.tag) {
          const wanted = normalizeText(state.filters.tag).replace(/^#/, "");
          const hasTag = item.tags.some(function (t) {
            return normalizeText(t).replace(/^#/, "") === wanted;
          });
          if (!hasTag) return false;
        }
        return matchesQuery(
          [item.title, item.description].concat(item.tags),
          state.query
        );
      }
    },
    blogs: {
      items: CATALOG.blogs,
      chipsKey: "topic",
      chips: ["All"].concat(BLOG_TOPICS.map(function (t) { return t.label; })),
      selects: [
        {
          key: "year",
          label: "Filter by year",
          defaultLabel: "All years",
          options: uniqueDescending(CATALOG.blogs, function (b) { return b.year; })
        },
        {
          key: "author",
          label: "Filter by author",
          defaultLabel: "All authors",
          options: uniqueByFreq(CATALOG.blogs, function (b) { return [b.author]; })
        }
      ],
      matches: function (item, state) {
        if (state.filters.topic) {
          const match = BLOG_TOPICS.find(function (t) { return t.label === state.filters.topic; });
          const targetTopic = match ? match.topic : state.filters.topic;
          if (item.topics.indexOf(targetTopic) === -1) return false;
        }
        if (state.filters.year && item.year !== state.filters.year) return false;
        if (state.filters.author && item.author !== state.filters.author) return false;
        if (state.filters.tag) {
          const wanted = normalizeText(state.filters.tag).replace(/^#/, "");
          const hasTag = item.tags.some(function (t) {
            return normalizeText(t).replace(/^#/, "") === wanted;
          });
          if (!hasTag) return false;
        }
        return matchesQuery(
          [item.title, item.description, item.author, item.date, item.year].concat(item.tags),
          state.query
        );
      }
    }
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function linkEl(href, external, className) {
    const a = el("a", className);
    a.href = href;
    if (external) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    return a;
  }

  function createMediaLink(item, mediaClass, ariaLabel) {
    const a = linkEl(item.url, item.external, mediaClass);
    a.setAttribute("aria-label", ariaLabel);
    const img = document.createElement("img");
    img.src = item.img;
    img.alt = item.imgAlt || "";
    img.loading = "lazy";
    a.appendChild(img);
    return a;
  }

  function createActions(actions) {
    const wrap = el("div", "actions");
    actions.forEach(function (act) {
      const a = linkEl(act.url, act.external, act.className);
      a.appendChild(document.createTextNode(act.label));
      if (act.className.indexOf("pill--primary") !== -1) {
        a.appendChild(document.createTextNode(" "));
        const arrow = document.createElement("img");
        arrow.src = "assets/arrow-right.svg";
        arrow.alt = "";
        a.appendChild(arrow);
      }
      wrap.appendChild(a);
    });
    return wrap;
  }

  function renderEventRow(item) {
    const article = el("article", "event-row");
    article.id = item.id;

    const dateBox = el("div", "event-date");
    dateBox.setAttribute("aria-hidden", "true");
    dateBox.appendChild(el("span", "event-date__month", item.month));
    dateBox.appendChild(el("span", "event-date__day", item.day));
    dateBox.appendChild(el("span", "event-date__year", item.year));
    article.appendChild(dateBox);

    article.appendChild(createMediaLink(item, item.mediaClass, item.title));

    const details = el("div", "event-details");
    const h3 = document.createElement("h3");
    const h3Link = linkEl(item.url, item.external);
    h3Link.textContent = item.title;
    h3.appendChild(h3Link);
    details.appendChild(h3);

    const meta = el("div", "event-meta");
    const dateSpan = document.createElement("span");
    const calIcon = el("i", "ph ph-calendar-blank");
    calIcon.setAttribute("aria-hidden", "true");
    dateSpan.appendChild(calIcon);
    dateSpan.appendChild(document.createTextNode(" " + item.dateText));
    meta.appendChild(dateSpan);

    const locSpan = document.createElement("span");
    const pinIcon = el("i", "ph ph-map-pin");
    pinIcon.setAttribute("aria-hidden", "true");
    locSpan.appendChild(pinIcon);
    locSpan.appendChild(document.createTextNode(" " + item.location));
    meta.appendChild(locSpan);
    details.appendChild(meta);

    details.appendChild(el("p", null, item.description));
    details.appendChild(createActions(item.actions));

    article.appendChild(details);
    return article;
  }

  function renderProjectCard(item, activeTag) {
    const article = el("article", "project-card");
    article.id = item.id;
    article.appendChild(createMediaLink(item, "media", item.title));

    const details = el("div", "project-details");
    const h3 = document.createElement("h3");
    const h3Link = linkEl(item.url, item.external);
    h3Link.textContent = item.title;
    h3.appendChild(h3Link);
    details.appendChild(h3);

    details.appendChild(el("p", null, item.description));

    const tagsDiv = el("div", "tags");
    tagsDiv.setAttribute("aria-label", "Project tags");
    item.tags.forEach(function (tag) {
      const tagLink = document.createElement("a");
      tagLink.href = "projects.html?tag=" + encodeURIComponent(tag);
      tagLink.textContent = tag;
      if (activeTag && normalizeText(activeTag) === normalizeText(tag)) {
        tagLink.className = "is-active";
      }
      tagsDiv.appendChild(tagLink);
    });
    details.appendChild(tagsDiv);

    details.appendChild(createActions(item.actions));
    article.appendChild(details);
    return article;
  }

  function renderBlogRow(item) {
    const article = el("article", "post-row");

    const meta = el("div", "post-meta");
    meta.appendChild(el("time", null, item.date));

    const authorSpan = el("span", "author");
    const avatar = document.createElement("img");
    avatar.src = item.authorImg;
    avatar.alt = item.author;
    avatar.width = 25;
    avatar.height = 25;
    avatar.loading = "lazy";
    authorSpan.appendChild(avatar);
    authorSpan.appendChild(el("span", null, item.author));
    meta.appendChild(authorSpan);
    article.appendChild(meta);

    const content = el("div", "post-content");
    if (item.img) {
      content.appendChild(createMediaLink(item, "media", "Read " + item.title));
    }

    const titleLink = linkEl(item.url, false, "post-title");
    titleLink.textContent = item.title;
    content.appendChild(titleLink);

    content.appendChild(el("p", null, item.description));

    const readLink = linkEl(item.url, false, "read-link");
    readLink.textContent = "Read more \u2192";
    content.appendChild(readLink);

    article.appendChild(content);
    return article;
  }

  function renderEmptyState(listingType, onReset) {
    const box = el("div", "listing-empty");
    box.appendChild(el("p", null, EMPTY_MESSAGES[listingType]));
    const btn = el("button", "listing-empty__reset", "Clear filters");
    btn.type = "button";
    btn.addEventListener("click", onReset);
    box.appendChild(btn);
    return box;
  }

  function init() {
    const controls = document.querySelector(".listing-controls[data-listing]");
    if (!controls) return;

    const listingType = controls.getAttribute("data-listing");
    const config = CONFIGS[listingType];
    if (!config) return;

    const searchInput = controls.querySelector(".listing-search__input");
    const clearSearchBtn = controls.querySelector(".listing-search__clear");
    const filterToggleBtn = controls.querySelector(".listing-search__filter");
    const filterPanel = controls.querySelector(".listing-filters");
    const pagination = document.querySelector(".pagination");
    const main = document.querySelector("main.listing-main");

    let featuredBlock = null;
    let resultsSection = null;
    let resultsHeading = null;
    let listContainer = null;

    if (listingType === "events") {
      featuredBlock = document.querySelector("[aria-labelledby='upcoming-events-heading']");
      resultsSection = document.querySelector("[aria-labelledby='previous-events-heading']");
      resultsHeading = document.getElementById("previous-events-heading");
      listContainer = resultsSection ? resultsSection.querySelector(".event-list") : null;
    } else if (listingType === "projects") {
      featuredBlock = document.querySelector("[aria-labelledby='latest-project-heading']");
      resultsSection = document.querySelector("[aria-labelledby='archive-projects-heading']");
      resultsHeading = document.getElementById("archive-projects-heading");
      listContainer = resultsSection ? resultsSection.querySelector(".projects-grid") : null;
    } else if (listingType === "blogs") {
      resultsSection = document.querySelector(".section--blog");
      featuredBlock = resultsSection ? resultsSection.querySelector(".featured") : null;
      listContainer = resultsSection ? resultsSection.querySelector(".post-list") : null;
    }

    if (!resultsSection || !listContainer) return;

    const initialListHTML = listContainer.innerHTML;
    let hasRenderedDynamic = false;

    const state = {
      query: "",
      filters: {}
    };

    function matchOptionIgnoreCase(options, rawValue) {
      const target = normalizeText(rawValue).replace(/^#/, "");
      for (let i = 0; i < options.length; i++) {
        if (options[i] === "All") continue;
        if (normalizeText(options[i]).replace(/^#/, "") === target) {
          return options[i];
        }
      }
      return null;
    }

    function readURLParams() {
      const params = new URLSearchParams(window.location.search);
      const q = params.get("q");
      if (q) state.query = q;

      const chipVal = params.get(config.chipsKey);
      if (chipVal) {
        const matched = matchOptionIgnoreCase(config.chips, chipVal);
        if (matched) {
          state.filters[config.chipsKey] = matched;
        } else if (listingType === "projects") {
          state.filters.tag = chipVal.charAt(0) === "#" ? chipVal : "#" + chipVal;
        }
      }

      config.selects.forEach(function (sel) {
        const val = params.get(sel.key);
        if (val) {
          const matched = matchOptionIgnoreCase(sel.options, val);
          if (matched) state.filters[sel.key] = matched;
        }
      });

      if (listingType === "blogs") {
        const tagParam = params.get("tag");
        if (tagParam) {
          state.filters.tag = tagParam.charAt(0) === "#" ? tagParam : "#" + tagParam;
        }
      }
    }

    function syncURLParams() {
      try {
        const url = new URL(window.location.href);
        const params = new URLSearchParams();
        if (state.query.trim()) params.set("q", state.query.trim());
        Object.keys(state.filters).forEach(function (k) {
          if (state.filters[k]) params.set(k, state.filters[k]);
        });
        const qs = params.toString();
        const nextUrl = url.pathname + (qs ? "?" + qs : "") + url.hash;
        window.history.replaceState(null, "", nextUrl);
      } catch (_) {
        // Ignore history restrictions under file:// if any
      }
    }

    function hasActiveFilters() {
      return Object.keys(state.filters).some(function (k) {
        return Boolean(state.filters[k]);
      });
    }

    function buildFilterControls() {
      filterPanel.textContent = "";

      const chips = config.chips.slice();
      if (
        listingType === "projects" &&
        state.filters.tag &&
        chips.indexOf(state.filters.tag) === -1
      ) {
        chips.splice(1, 0, state.filters.tag);
      }

      const activeMain = state.filters[config.chipsKey];
      const allActive = !hasActiveFilters();

      chips.forEach(function (opt) {
        const btn = el("button", "filter-chip", opt);
        btn.type = "button";
        const isPressed = opt === "All" ? allActive : activeMain === opt;
        btn.setAttribute("aria-pressed", isPressed ? "true" : "false");

        btn.addEventListener("click", function () {
          if (opt === "All") {
            state.filters = {};
          } else if (state.filters[config.chipsKey] === opt) {
            delete state.filters[config.chipsKey];
          } else {
            state.filters[config.chipsKey] = opt;
          }
          buildFilterControls();
          applyAndRender();
        });

        filterPanel.appendChild(btn);
      });

      if (listingType === "blogs" && state.filters.tag) {
        const tagBtn = el("button", "filter-chip", state.filters.tag + " \u00d7");
        tagBtn.type = "button";
        tagBtn.setAttribute("aria-pressed", "true");
        tagBtn.addEventListener("click", function () {
          delete state.filters.tag;
          buildFilterControls();
          applyAndRender();
        });
        filterPanel.appendChild(tagBtn);
      }

      config.selects.forEach(function (selCfg) {
        const wrap = el("div", "filter-select-wrap");
        const select = el("select", "filter-select");
        select.setAttribute("aria-label", selCfg.label);

        const defaultOpt = el("option", null, selCfg.defaultLabel);
        defaultOpt.value = "";
        select.appendChild(defaultOpt);

        selCfg.options.forEach(function (opt) {
          const option = el("option", null, opt);
          option.value = opt;
          select.appendChild(option);
        });

        select.value = state.filters[selCfg.key] || "";

        const chip = el("span", "filter-chip" + (select.value ? " is-active" : ""));
        chip.setAttribute("aria-hidden", "true");
        chip.appendChild(el("span", null, select.value || selCfg.defaultLabel));
        const caret = el("i", "ph ph-caret-down");
        chip.appendChild(caret);

        select.addEventListener("change", function () {
          if (select.value) {
            state.filters[selCfg.key] = select.value;
          } else {
            delete state.filters[selCfg.key];
          }
          buildFilterControls();
          applyAndRender();
        });

        wrap.appendChild(select);
        wrap.appendChild(chip);
        filterPanel.appendChild(wrap);
      });
    }

    function updateSearchUI() {
      filterToggleBtn.classList.toggle("is-active", hasActiveFilters());
      clearSearchBtn.hidden = !searchInput.value;
    }

    function resetAll() {
      state.query = "";
      state.filters = {};
      searchInput.value = "";
      buildFilterControls();
      applyAndRender();
    }

    function applyAndRender() {
      updateSearchUI();
      syncURLParams();

      const isFiltering = Boolean(state.query.trim()) || hasActiveFilters();

      if (!isFiltering) {
        if (featuredBlock) featuredBlock.hidden = false;
        if (resultsHeading) resultsHeading.hidden = false;
        if (pagination) pagination.hidden = false;
        if (hasRenderedDynamic) {
          listContainer.innerHTML = initialListHTML;
          hasRenderedDynamic = false;
        }
        return;
      }

      hasRenderedDynamic = true;
      if (featuredBlock) featuredBlock.hidden = true;
      if (resultsHeading) resultsHeading.hidden = true;
      if (pagination) pagination.hidden = true;

      const matches = config.items.filter(function (item) {
        return config.matches(item, state);
      });

      listContainer.textContent = "";

      if (matches.length === 0) {
        listContainer.appendChild(renderEmptyState(listingType, resetAll));
        return;
      }

      const frag = document.createDocumentFragment();
      matches.forEach(function (item) {
        if (listingType === "events") {
          frag.appendChild(renderEventRow(item));
        } else if (listingType === "projects") {
          frag.appendChild(renderProjectCard(item, state.filters.tag));
        } else if (listingType === "blogs") {
          frag.appendChild(renderBlogRow(item));
        }
      });
      listContainer.appendChild(frag);
    }

    function toggleFilterPanel(open) {
      const shouldOpen = typeof open === "boolean" ? open : filterPanel.hidden;
      filterPanel.hidden = !shouldOpen;
      filterToggleBtn.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
    }

    readURLParams();
    buildFilterControls();
    if (state.query) searchInput.value = state.query;
    if (hasActiveFilters()) toggleFilterPanel(true);

    searchInput.addEventListener("input", function () {
      state.query = searchInput.value;
      applyAndRender();
    });

    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") e.preventDefault();
    });

    clearSearchBtn.addEventListener("click", function () {
      state.query = "";
      searchInput.value = "";
      applyAndRender();
      searchInput.focus();
    });

    filterToggleBtn.addEventListener("click", function () {
      toggleFilterPanel();
    });

    controls.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (!filterPanel.hidden) {
          toggleFilterPanel(false);
          filterToggleBtn.focus();
        } else if (document.activeElement === searchInput && searchInput.value) {
          state.query = "";
          searchInput.value = "";
          applyAndRender();
        }
      }
    });

    if (listingType === "projects" && main) {
      main.addEventListener("click", function (e) {
        const tagLink = e.target.closest(".project-card .tags a, .project-featured .tags a");
        if (!tagLink) return;
        e.preventDefault();
        const clickedTag = tagLink.textContent.trim();
        if (state.filters.tag === clickedTag) {
          delete state.filters.tag;
        } else {
          state.filters.tag = clickedTag;
          toggleFilterPanel(true);
        }
        buildFilterControls();
        applyAndRender();
        controls.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }

    applyAndRender();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
