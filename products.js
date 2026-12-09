const PRODUCTS = [
  {
    "id": 1,
    "name": "ROG Strix Scar 18",
    "brand": "ASUS ROG",
    "category": "Gaming Laptops",
    "price": 1499,
    "originalPrice": 1620,
    "rating": 4.3,
    "reviewsCount": 74,
    "specs": {
      "CPU": "Intel Core i9-14900HX",
      "GPU": "NVIDIA RTX 4090 16GB",
      "RAM": "64GB DDR5",
      "Storage": "2TB NVMe Gen4",
      "Display": "18\" QHD+ 240Hz Mini-LED",
      "Battery/OS": "90Wh / Windows 11 Pro"
    },
    "badge": "New",
    "imageUrl": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80&item=1"
  },
  {
    "id": 2,
    "name": "ROG Zephyrus G16 OLED",
    "brand": "ASUS ROG",
    "category": "Gaming Laptops",
    "price": 1669,
    "originalPrice": 1800,
    "rating": 4.3,
    "reviewsCount": 103,
    "specs": {
      "CPU": "Intel Core Ultra 9 185H",
      "GPU": "NVIDIA RTX 4080 12GB",
      "RAM": "32GB LPDDR5X",
      "Storage": "2TB NVMe Gen4",
      "Display": "16\" 2.5K 240Hz OLED",
      "Battery/OS": "90Wh / Windows 11 Pro"
    },
    "badge": "Top Rated",
    "imageUrl": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80&item=2"
  },
  {
    "id": 3,
    "name": "Titan 18 HX",
    "brand": "MSI",
    "category": "Gaming Laptops",
    "price": 1839,
    "originalPrice": 2170,
    "rating": 4.3,
    "reviewsCount": 132,
    "specs": {
      "CPU": "Intel Core i9-14900HX",
      "GPU": "NVIDIA RTX 4090 16GB",
      "RAM": "128GB DDR5",
      "Storage": "4TB RAID NVMe",
      "Display": "18\" 4K 120Hz Mini-LED",
      "Battery/OS": "99.9Wh / Windows 11 Pro"
    },
    "badge": "Best Seller",
    "imageUrl": "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=900&q=80&item=3"
  },
  {
    "id": 4,
    "name": "Raider GE78 HX",
    "brand": "MSI",
    "category": "Gaming Laptops",
    "price": 2009,
    "originalPrice": 2170,
    "rating": 4.3,
    "reviewsCount": 161,
    "specs": {
      "CPU": "Intel Core i9-14900HX",
      "GPU": "NVIDIA RTX 4070 8GB",
      "RAM": "32GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "17\" QHD+ 240Hz IPS",
      "Battery/OS": "99.9Wh / Windows 11 Home"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=900&q=80&item=4"
  },
  {
    "id": 5,
    "name": "Predator Helios 18",
    "brand": "Acer Predator",
    "category": "Gaming Laptops",
    "price": 2179,
    "originalPrice": 2350,
    "rating": 4.3,
    "reviewsCount": 190,
    "specs": {
      "CPU": "Intel Core i9-14900HX",
      "GPU": "NVIDIA RTX 4080 12GB",
      "RAM": "32GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "18\" WQXGA 250Hz Mini-LED",
      "Battery/OS": "90Wh / Windows 11 Home"
    },
    "badge": "Flagship",
    "imageUrl": "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=900&q=80&item=5"
  },
  {
    "id": 6,
    "name": "Predator Triton Neo 16",
    "brand": "Acer Predator",
    "category": "Gaming Laptops",
    "price": 2349,
    "originalPrice": 2770,
    "rating": 4.3,
    "reviewsCount": 219,
    "specs": {
      "CPU": "Intel Core Ultra 7 155H",
      "GPU": "NVIDIA RTX 4070 8GB",
      "RAM": "16GB LPDDR5X",
      "Storage": "1TB NVMe Gen4",
      "Display": "16\" WQXGA 165Hz IPS",
      "Battery/OS": "76Wh / Windows 11 Home"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=900&q=80&item=6"
  },
  {
    "id": 7,
    "name": "Blade 16 Dual-Mode",
    "brand": "Razer Blade",
    "category": "Gaming Laptops",
    "price": 2519,
    "originalPrice": 2720,
    "rating": 4.3,
    "reviewsCount": 248,
    "specs": {
      "CPU": "Intel Core i9-14900HX",
      "GPU": "NVIDIA RTX 4090 16GB",
      "RAM": "32GB DDR5",
      "Storage": "2TB NVMe Gen4",
      "Display": "16\" UHD+/FHD+ OLED",
      "Battery/OS": "95.2Wh / Windows 11 Home"
    },
    "badge": "Top Rated",
    "imageUrl": "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=80&item=7"
  },
  {
    "id": 8,
    "name": "Blade 14 Mercury",
    "brand": "Razer Blade",
    "category": "Gaming Laptops",
    "price": 2689,
    "originalPrice": 2900,
    "rating": 4.3,
    "reviewsCount": 277,
    "specs": {
      "CPU": "AMD Ryzen 9 8945HS",
      "GPU": "NVIDIA RTX 4070 8GB",
      "RAM": "16GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "14\" QHD+ 240Hz IPS",
      "Battery/OS": "68.1Wh / Windows 11 Home"
    },
    "badge": "Best Seller",
    "imageUrl": "https://images.unsplash.com/photo-1593642634315-48f5414c3ad9?auto=format&fit=crop&w=900&q=80&item=8"
  },
  {
    "id": 9,
    "name": "Alienware m18 R2",
    "brand": "Alienware",
    "category": "Gaming Laptops",
    "price": 2859,
    "originalPrice": 3370,
    "rating": 4.3,
    "reviewsCount": 306,
    "specs": {
      "CPU": "Intel Core i9-14900HX",
      "GPU": "NVIDIA RTX 4080 12GB",
      "RAM": "32GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "18\" QHD+ 165Hz G-SYNC",
      "Battery/OS": "97Wh / Windows 11 Home"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&w=900&q=80&item=9"
  },
  {
    "id": 10,
    "name": "Alienware x16 R2",
    "brand": "Alienware",
    "category": "Gaming Laptops",
    "price": 3029,
    "originalPrice": 3270,
    "rating": 4.3,
    "reviewsCount": 335,
    "specs": {
      "CPU": "Intel Core Ultra 9 185H",
      "GPU": "NVIDIA RTX 4070 8GB",
      "RAM": "32GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "16\" QHD+ 240Hz Dolby Vision",
      "Battery/OS": "90Wh / Windows 11 Home"
    },
    "badge": "Flagship",
    "imageUrl": "https://images.unsplash.com/photo-1593642532973-d31b6557fa68?auto=format&fit=crop&w=900&q=80&item=10"
  },
  {
    "id": 11,
    "name": "ROG Flow X16",
    "brand": "ASUS ROG",
    "category": "Gaming Laptops",
    "price": 3199,
    "originalPrice": 3450,
    "rating": 4.3,
    "reviewsCount": 364,
    "specs": {
      "CPU": "AMD Ryzen 9 7940HS",
      "GPU": "NVIDIA RTX 4060 8GB",
      "RAM": "16GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "16\" Nebula HDR Touch",
      "Battery/OS": "90Wh / Windows 11 Home"
    },
    "badge": "New",
    "imageUrl": "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=80&item=11"
  },
  {
    "id": 12,
    "name": "Cyborg 15 A13V",
    "brand": "MSI",
    "category": "Gaming Laptops",
    "price": 3369,
    "originalPrice": 3980,
    "rating": 4.3,
    "reviewsCount": 393,
    "specs": {
      "CPU": "Intel Core i7-13620H",
      "GPU": "NVIDIA RTX 4060 8GB",
      "RAM": "16GB DDR5",
      "Storage": "512GB NVMe Gen4",
      "Display": "15.6\" FHD 144Hz IPS",
      "Battery/OS": "53.5Wh / Windows 11 Home"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80&item=12"
  },
  {
    "id": 13,
    "name": "Predator Helios Neo 16",
    "brand": "Acer Predator",
    "category": "Gaming Laptops",
    "price": 3539,
    "originalPrice": 3820,
    "rating": 4.3,
    "reviewsCount": 422,
    "specs": {
      "CPU": "Intel Core i7-14700HX",
      "GPU": "NVIDIA RTX 4060 8GB",
      "RAM": "16GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "16\" WQXGA 165Hz IPS",
      "Battery/OS": "90Wh / Windows 11 Home"
    },
    "badge": "Best Seller",
    "imageUrl": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80&item=13"
  },
  {
    "id": 14,
    "name": "Blade 18",
    "brand": "Razer Blade",
    "category": "Gaming Laptops",
    "price": 3709,
    "originalPrice": 4010,
    "rating": 4.3,
    "reviewsCount": 451,
    "specs": {
      "CPU": "Intel Core i9-14900HX",
      "GPU": "NVIDIA RTX 4080 12GB",
      "RAM": "32GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "18\" QHD+ 300Hz IPS",
      "Battery/OS": "91.7Wh / Windows 11 Home"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80&item=14"
  },
  {
    "id": 15,
    "name": "ROG Strix G16",
    "brand": "ASUS ROG",
    "category": "Gaming Laptops",
    "price": 3879,
    "originalPrice": 4580,
    "rating": 4.3,
    "reviewsCount": 480,
    "specs": {
      "CPU": "Intel Core i7-13650HX",
      "GPU": "NVIDIA RTX 4060 8GB",
      "RAM": "16GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "16\" FHD+ 165Hz IPS",
      "Battery/OS": "90Wh / Windows 11 Home"
    },
    "badge": "Flagship",
    "imageUrl": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80&item=15"
  },
  {
    "id": 16,
    "name": "Alienware m16 R2",
    "brand": "Alienware",
    "category": "Gaming Laptops",
    "price": 4049,
    "originalPrice": 4370,
    "rating": 4.3,
    "reviewsCount": 509,
    "specs": {
      "CPU": "Intel Core Ultra 7 155H",
      "GPU": "NVIDIA RTX 4060 8GB",
      "RAM": "16GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "16\" QHD+ 240Hz G-SYNC",
      "Battery/OS": "90Wh / Windows 11 Home"
    },
    "badge": "New",
    "imageUrl": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80&item=16"
  },
  {
    "id": 17,
    "name": "XPS 13 Plus 9340",
    "brand": "Dell XPS",
    "category": "Ultrabooks",
    "price": 1099,
    "originalPrice": 1190,
    "rating": 4.3,
    "reviewsCount": 58,
    "specs": {
      "CPU": "Intel Core Ultra 7 155H",
      "GPU": "Intel Arc Graphics",
      "RAM": "16GB LPDDR5X",
      "Storage": "512GB NVMe Gen4",
      "Display": "13.4\" FHD+ InfinityEdge",
      "Battery/OS": "55Wh / Windows 11 Home"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1484788984921-03950e2b963c?auto=format&fit=crop&w=900&q=80&item=17"
  },
  {
    "id": 18,
    "name": "XPS 14 9440",
    "brand": "Dell XPS",
    "category": "Ultrabooks",
    "price": 1209,
    "originalPrice": 1430,
    "rating": 4.3,
    "reviewsCount": 87,
    "specs": {
      "CPU": "Intel Core Ultra 7 155H",
      "GPU": "NVIDIA RTX 4050 6GB",
      "RAM": "32GB LPDDR5X",
      "Storage": "1TB NVMe Gen4",
      "Display": "14.5\" 3.2K OLED Touch",
      "Battery/OS": "69.5Wh / Windows 11 Home"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1511385348864-08524af60498?auto=format&fit=crop&w=900&q=80&item=18"
  },
  {
    "id": 19,
    "name": "XPS 16 9640",
    "brand": "Dell XPS",
    "category": "Ultrabooks",
    "price": 1319,
    "originalPrice": 1420,
    "rating": 4.3,
    "reviewsCount": 116,
    "specs": {
      "CPU": "Intel Core Ultra 9 185H",
      "GPU": "NVIDIA RTX 4070 8GB",
      "RAM": "64GB LPDDR5X",
      "Storage": "2TB NVMe Gen4",
      "Display": "16.3\" 4K+ OLED Touch",
      "Battery/OS": "99.5Wh / Windows 11 Pro"
    },
    "badge": "New",
    "imageUrl": "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=900&q=80&item=19"
  },
  {
    "id": 20,
    "name": "Spectre x360 14",
    "brand": "HP Spectre",
    "category": "Ultrabooks",
    "price": 1429,
    "originalPrice": 1540,
    "rating": 4.3,
    "reviewsCount": 145,
    "specs": {
      "CPU": "Intel Core Ultra 7 155H",
      "GPU": "Intel Arc Graphics",
      "RAM": "16GB LPDDR5X",
      "Storage": "1TB NVMe Gen4",
      "Display": "14\" 2.8K OLED 120Hz",
      "Battery/OS": "68Wh / Windows 11 Home"
    },
    "badge": "Top Rated",
    "imageUrl": "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=80&item=20"
  },
  {
    "id": 21,
    "name": "Spectre x360 16",
    "brand": "HP Spectre",
    "category": "Ultrabooks",
    "price": 1539,
    "originalPrice": 1820,
    "rating": 4.3,
    "reviewsCount": 174,
    "specs": {
      "CPU": "Intel Core Ultra 7 155H",
      "GPU": "Intel Arc Graphics",
      "RAM": "32GB LPDDR5X",
      "Storage": "2TB NVMe Gen4",
      "Display": "16\" 2.8K OLED Touch",
      "Battery/OS": "83Wh / Windows 11 Home"
    },
    "badge": "Best Seller",
    "imageUrl": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80&item=21"
  },
  {
    "id": 22,
    "name": "Zenbook 14 OLED",
    "brand": "ASUS",
    "category": "Ultrabooks",
    "price": 1649,
    "originalPrice": 1780,
    "rating": 4.3,
    "reviewsCount": 203,
    "specs": {
      "CPU": "Intel Core Ultra 7 155H",
      "GPU": "Intel Arc Graphics",
      "RAM": "16GB LPDDR5X",
      "Storage": "1TB NVMe Gen4",
      "Display": "14\" 3K 120Hz Lumina OLED",
      "Battery/OS": "75Wh / Windows 11 Home"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80&item=22"
  },
  {
    "id": 23,
    "name": "Zenbook Pro 16X OLED",
    "brand": "ASUS",
    "category": "Ultrabooks",
    "price": 1759,
    "originalPrice": 1900,
    "rating": 4.3,
    "reviewsCount": 232,
    "specs": {
      "CPU": "Intel Core i9-13905H",
      "GPU": "NVIDIA RTX 4080 8GB",
      "RAM": "32GB LPDDR5X",
      "Storage": "1TB NVMe Gen4",
      "Display": "16\" 3.2K 120Hz OLED Touch",
      "Battery/OS": "96Wh / Windows 11 Pro"
    },
    "badge": "Flagship",
    "imageUrl": "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=900&q=80&item=23"
  },
  {
    "id": 24,
    "name": "Yoga 9i 2-in-1 Aura",
    "brand": "Lenovo",
    "category": "Ultrabooks",
    "price": 1869,
    "originalPrice": 2210,
    "rating": 4.3,
    "reviewsCount": 261,
    "specs": {
      "CPU": "Intel Core Ultra 7 258V",
      "GPU": "Intel Arc 140V",
      "RAM": "32GB LPDDR5X",
      "Storage": "1TB NVMe Gen4",
      "Display": "14\" 2.8K OLED Rotating Soundbar",
      "Battery/OS": "75Wh / Windows 11 Home"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=900&q=80&item=24"
  },
  {
    "id": 25,
    "name": "Yoga Slim 7i Carbon",
    "brand": "Lenovo",
    "category": "Ultrabooks",
    "price": 1979,
    "originalPrice": 2140,
    "rating": 4.3,
    "reviewsCount": 290,
    "specs": {
      "CPU": "Intel Core Ultra 7 155H",
      "GPU": "Intel Arc Graphics",
      "RAM": "16GB LPDDR5X",
      "Storage": "1TB NVMe Gen4",
      "Display": "14\" 2.8K OLED 90Hz",
      "Battery/OS": "65Wh / Windows 11 Home"
    },
    "badge": "Top Rated",
    "imageUrl": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80&item=25"
  },
  {
    "id": 26,
    "name": "Surface Laptop 7",
    "brand": "Microsoft Surface",
    "category": "Ultrabooks",
    "price": 2089,
    "originalPrice": 2260,
    "rating": 4.3,
    "reviewsCount": 319,
    "specs": {
      "CPU": "Snapdragon X Elite (12-Core)",
      "GPU": "Qualcomm Adreno GPU",
      "RAM": "16GB LPDDR5X",
      "Storage": "512GB NVMe Gen4",
      "Display": "13.8\" PixelSense Flow 120Hz",
      "Battery/OS": "54Wh / Windows 11 Home"
    },
    "badge": "Best Seller",
    "imageUrl": "https://images.unsplash.com/photo-1537498425277-c283d32ef9db?auto=format&fit=crop&w=900&q=80&item=26"
  },
  {
    "id": 27,
    "name": "Surface Pro 11",
    "brand": "Microsoft Surface",
    "category": "Ultrabooks",
    "price": 2199,
    "originalPrice": 2590,
    "rating": 4.3,
    "reviewsCount": 348,
    "specs": {
      "CPU": "Snapdragon X Elite (12-Core)",
      "GPU": "Qualcomm Adreno GPU",
      "RAM": "32GB LPDDR5X",
      "Storage": "1TB NVMe Gen4",
      "Display": "13\" OLED PixelSense 120Hz",
      "Battery/OS": "53Wh / Windows 11 Home"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1560732488-7b4df48c1c78?auto=format&fit=crop&w=900&q=80&item=27"
  },
  {
    "id": 28,
    "name": "Zenbook Duo (2024)",
    "brand": "ASUS",
    "category": "Ultrabooks",
    "price": 2309,
    "originalPrice": 2490,
    "rating": 4.3,
    "reviewsCount": 377,
    "specs": {
      "CPU": "Intel Core Ultra 9 185H",
      "GPU": "Intel Arc Graphics",
      "RAM": "32GB LPDDR5X",
      "Storage": "1TB NVMe Gen4",
      "Display": "Dual 14\" 3K 120Hz OLED",
      "Battery/OS": "75Wh / Windows 11 Home"
    },
    "badge": "Flagship",
    "imageUrl": "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=900&q=80&item=28"
  },
  {
    "id": 29,
    "name": "XPS 13 9345",
    "brand": "Dell XPS",
    "category": "Ultrabooks",
    "price": 2419,
    "originalPrice": 2610,
    "rating": 4.3,
    "reviewsCount": 406,
    "specs": {
      "CPU": "Snapdragon X Elite",
      "GPU": "Qualcomm Adreno GPU",
      "RAM": "16GB LPDDR5X",
      "Storage": "512GB NVMe Gen4",
      "Display": "13.4\" FHD+ 120Hz",
      "Battery/OS": "55Wh / Windows 11 Home"
    },
    "badge": "New",
    "imageUrl": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80&item=29"
  },
  {
    "id": 30,
    "name": "Surface Laptop Studio 2",
    "brand": "Microsoft Surface",
    "category": "Ultrabooks",
    "price": 2529,
    "originalPrice": 2980,
    "rating": 4.3,
    "reviewsCount": 435,
    "specs": {
      "CPU": "Intel Core i7-13700H",
      "GPU": "NVIDIA RTX 4060 8GB",
      "RAM": "32GB LPDDR5X",
      "Storage": "1TB NVMe Gen4",
      "Display": "14.4\" PixelSense Flow Touch",
      "Battery/OS": "58Wh / Windows 11 Pro"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=900&q=80&item=30"
  },
  {
    "id": 31,
    "name": "Yoga Pro 9i 16",
    "brand": "Lenovo",
    "category": "Ultrabooks",
    "price": 2639,
    "originalPrice": 2850,
    "rating": 4.3,
    "reviewsCount": 464,
    "specs": {
      "CPU": "Intel Core Ultra 9 185H",
      "GPU": "NVIDIA RTX 4060 8GB",
      "RAM": "32GB LPDDR5X",
      "Storage": "1TB NVMe Gen4",
      "Display": "16\" 3.2K Mini-LED 165Hz",
      "Battery/OS": "84Wh / Windows 11 Home"
    },
    "badge": "Best Seller",
    "imageUrl": "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80&item=31"
  },
  {
    "id": 32,
    "name": "MacBook Air 13\" M3",
    "brand": "Apple",
    "category": "MacBooks",
    "price": 999,
    "originalPrice": 1080,
    "rating": 4.3,
    "reviewsCount": 493,
    "specs": {
      "CPU": "Apple M3 (8-Core CPU)",
      "GPU": "Apple M3 10-Core GPU",
      "RAM": "16GB Unified",
      "Storage": "512GB SSD",
      "Display": "13.6\" Liquid Retina IPS",
      "Battery/OS": "52.6Wh / macOS Sequoia"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&w=900&q=80&item=32"
  },
  {
    "id": 33,
    "name": "MacBook Air 15\" M3",
    "brand": "Apple",
    "category": "MacBooks",
    "price": 1179,
    "originalPrice": 1390,
    "rating": 4.3,
    "reviewsCount": 522,
    "specs": {
      "CPU": "Apple M3 (8-Core CPU)",
      "GPU": "Apple M3 10-Core GPU",
      "RAM": "16GB Unified",
      "Storage": "512GB SSD",
      "Display": "15.3\" Liquid Retina IPS",
      "Battery/OS": "66.5Wh / macOS Sequoia"
    },
    "badge": "Flagship",
    "imageUrl": "https://images.unsplash.com/photo-1618424161497-244a34f67290?auto=format&fit=crop&w=900&q=80&item=33"
  },
  {
    "id": 34,
    "name": "MacBook Pro 14\" M3 Pro",
    "brand": "Apple",
    "category": "MacBooks",
    "price": 1359,
    "originalPrice": 1470,
    "rating": 4.3,
    "reviewsCount": 71,
    "specs": {
      "CPU": "Apple M3 Pro (11-Core CPU)",
      "GPU": "Apple M3 Pro 14-Core GPU",
      "RAM": "18GB Unified",
      "Storage": "512GB SSD",
      "Display": "14.2\" Liquid Retina XDR 120Hz",
      "Battery/OS": "72.4Wh / macOS Sequoia"
    },
    "badge": "New",
    "imageUrl": "https://images.unsplash.com/photo-1629131726692-1acbcd0c53bd?auto=format&fit=crop&w=900&q=80&item=34"
  },
  {
    "id": 35,
    "name": "MacBook Pro 14\" M4 Pro",
    "brand": "Apple",
    "category": "MacBooks",
    "price": 1539,
    "originalPrice": 1660,
    "rating": 4.3,
    "reviewsCount": 100,
    "specs": {
      "CPU": "Apple M4 Pro (12-Core CPU)",
      "GPU": "Apple M4 Pro 16-Core GPU",
      "RAM": "24GB Unified",
      "Storage": "1TB SSD",
      "Display": "14.2\" Liquid Retina XDR 120Hz",
      "Battery/OS": "72.4Wh / macOS Sequoia"
    },
    "badge": "Top Rated",
    "imageUrl": "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=900&q=80&item=35"
  },
  {
    "id": 36,
    "name": "MacBook Pro 16\" M3 Max",
    "brand": "Apple",
    "category": "MacBooks",
    "price": 1719,
    "originalPrice": 2030,
    "rating": 4.3,
    "reviewsCount": 129,
    "specs": {
      "CPU": "Apple M3 Max (16-Core CPU)",
      "GPU": "Apple M3 Max 40-Core GPU",
      "RAM": "48GB Unified",
      "Storage": "1TB SSD",
      "Display": "16.2\" Liquid Retina XDR 120Hz",
      "Battery/OS": "100Wh / macOS Sequoia"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1585792180665-b76c7d5e035e?auto=format&fit=crop&w=900&q=80&item=36"
  },
  {
    "id": 37,
    "name": "MacBook Pro 16\" M4 Max",
    "brand": "Apple",
    "category": "MacBooks",
    "price": 1899,
    "originalPrice": 2050,
    "rating": 4.3,
    "reviewsCount": 158,
    "specs": {
      "CPU": "Apple M4 Max (16-Core CPU)",
      "GPU": "Apple M4 Max 40-Core GPU",
      "RAM": "64GB Unified",
      "Storage": "2TB SSD",
      "Display": "16.2\" Liquid Retina XDR 120Hz",
      "Battery/OS": "100Wh / macOS Sequoia"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=900&q=80&item=37"
  },
  {
    "id": 38,
    "name": "MacBook Air 13\" M2",
    "brand": "Apple",
    "category": "MacBooks",
    "price": 2079,
    "originalPrice": 2250,
    "rating": 4.3,
    "reviewsCount": 187,
    "specs": {
      "CPU": "Apple M2 (8-Core CPU)",
      "GPU": "Apple M2 8-Core GPU",
      "RAM": "8GB Unified",
      "Storage": "256GB SSD",
      "Display": "13.6\" Liquid Retina IPS",
      "Battery/OS": "52.6Wh / macOS Sequoia"
    },
    "badge": "Flagship",
    "imageUrl": "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=900&q=80&item=38"
  },
  {
    "id": 39,
    "name": "MacBook Air 15\" M2",
    "brand": "Apple",
    "category": "MacBooks",
    "price": 2259,
    "originalPrice": 2670,
    "rating": 4.3,
    "reviewsCount": 216,
    "specs": {
      "CPU": "Apple M2 (8-Core CPU)",
      "GPU": "Apple M2 10-Core GPU",
      "RAM": "16GB Unified",
      "Storage": "512GB SSD",
      "Display": "15.3\" Liquid Retina IPS",
      "Battery/OS": "66.5Wh / macOS Sequoia"
    },
    "badge": "New",
    "imageUrl": "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=900&q=80&item=39"
  },
  {
    "id": 40,
    "name": "MacBook Pro 14\" M4",
    "brand": "Apple",
    "category": "MacBooks",
    "price": 2439,
    "originalPrice": 2630,
    "rating": 4.3,
    "reviewsCount": 245,
    "specs": {
      "CPU": "Apple M4 (10-Core CPU)",
      "GPU": "Apple M4 10-Core GPU",
      "RAM": "16GB Unified",
      "Storage": "512GB SSD",
      "Display": "14.2\" Liquid Retina XDR 120Hz",
      "Battery/OS": "72.4Wh / macOS Sequoia"
    },
    "badge": "Top Rated",
    "imageUrl": "https://images.unsplash.com/photo-1587202372516-9480e35b79c1?auto=format&fit=crop&w=900&q=80&item=40"
  },
  {
    "id": 41,
    "name": "MacBook Pro 16\" M3 Pro",
    "brand": "Apple",
    "category": "MacBooks",
    "price": 2619,
    "originalPrice": 2830,
    "rating": 4.3,
    "reviewsCount": 274,
    "specs": {
      "CPU": "Apple M3 Pro (12-Core CPU)",
      "GPU": "Apple M3 Pro 18-Core GPU",
      "RAM": "36GB Unified",
      "Storage": "512GB SSD",
      "Display": "16.2\" Liquid Retina XDR 120Hz",
      "Battery/OS": "100Wh / macOS Sequoia"
    },
    "badge": "Best Seller",
    "imageUrl": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=80&item=41"
  },
  {
    "id": 42,
    "name": "MacBook Pro 14\" M3 Max",
    "brand": "Apple",
    "category": "MacBooks",
    "price": 2799,
    "originalPrice": 3300,
    "rating": 4.3,
    "reviewsCount": 303,
    "specs": {
      "CPU": "Apple M3 Max (14-Core CPU)",
      "GPU": "Apple M3 Max 30-Core GPU",
      "RAM": "36GB Unified",
      "Storage": "1TB SSD",
      "Display": "14.2\" Liquid Retina XDR 120Hz",
      "Battery/OS": "72.4Wh / macOS Sequoia"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80&item=42"
  },
  {
    "id": 43,
    "name": "MacBook Air 13\" M3 24GB",
    "brand": "Apple",
    "category": "MacBooks",
    "price": 2979,
    "originalPrice": 3220,
    "rating": 4.3,
    "reviewsCount": 332,
    "specs": {
      "CPU": "Apple M3 (8-Core CPU)",
      "GPU": "Apple M3 10-Core GPU",
      "RAM": "24GB Unified",
      "Storage": "512GB SSD",
      "Display": "13.6\" Liquid Retina IPS",
      "Battery/OS": "52.6Wh / macOS Sequoia"
    },
    "badge": "Flagship",
    "imageUrl": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80&item=43"
  },
  {
    "id": 44,
    "name": "MacBook Pro 16\" M2 Max",
    "brand": "Apple",
    "category": "MacBooks",
    "price": 3159,
    "originalPrice": 3410,
    "rating": 4.3,
    "reviewsCount": 361,
    "specs": {
      "CPU": "Apple M2 Max (12-Core CPU)",
      "GPU": "Apple M2 Max 38-Core GPU",
      "RAM": "32GB Unified",
      "Storage": "1TB SSD",
      "Display": "16.2\" Liquid Retina XDR 120Hz",
      "Battery/OS": "100Wh / macOS Sequoia"
    },
    "badge": "New",
    "imageUrl": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80&item=44"
  },
  {
    "id": 45,
    "name": "MacBook Pro 14\" M4 Max",
    "brand": "Apple",
    "category": "MacBooks",
    "price": 3339,
    "originalPrice": 3940,
    "rating": 4.3,
    "reviewsCount": 390,
    "specs": {
      "CPU": "Apple M4 Max (14-Core CPU)",
      "GPU": "Apple M4 Max 32-Core GPU",
      "RAM": "36GB Unified",
      "Storage": "1TB SSD",
      "Display": "14.2\" Liquid Retina XDR 120Hz",
      "Battery/OS": "72.4Wh / macOS Sequoia"
    },
    "badge": "Top Rated",
    "imageUrl": "https://images.unsplash.com/photo-1510511433919-01d32270505b?auto=format&fit=crop&w=900&q=80&item=45"
  },
  {
    "id": 46,
    "name": "MacBook Air 15\" M3 24GB",
    "brand": "Apple",
    "category": "MacBooks",
    "price": 3519,
    "originalPrice": 3800,
    "rating": 4.3,
    "reviewsCount": 419,
    "specs": {
      "CPU": "Apple M3 (8-Core CPU)",
      "GPU": "Apple M3 10-Core GPU",
      "RAM": "24GB Unified",
      "Storage": "1TB SSD",
      "Display": "15.3\" Liquid Retina IPS",
      "Battery/OS": "66.5Wh / macOS Sequoia"
    },
    "badge": "Best Seller",
    "imageUrl": "https://images.unsplash.com/photo-1508830524289-0adcbe822b40?auto=format&fit=crop&w=900&q=80&item=46"
  },
  {
    "id": 47,
    "name": "ThinkPad X1 Carbon Gen 12",
    "brand": "Lenovo ThinkPad",
    "category": "Business Laptops",
    "price": 1149,
    "originalPrice": 1240,
    "rating": 4.3,
    "reviewsCount": 448,
    "specs": {
      "CPU": "Intel Core Ultra 7 165U",
      "GPU": "Intel Integrated Graphics",
      "RAM": "32GB LPDDR5X",
      "Storage": "1TB NVMe Opal",
      "Display": "14\" 2.8K OLED Anti-Glare",
      "Battery/OS": "57Wh / Windows 11 Pro"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=900&q=80&item=47"
  },
  {
    "id": 48,
    "name": "ThinkPad T14s Gen 5",
    "brand": "Lenovo ThinkPad",
    "category": "Business Laptops",
    "price": 1244,
    "originalPrice": 1470,
    "rating": 4.3,
    "reviewsCount": 477,
    "specs": {
      "CPU": "AMD Ryzen 7 PRO 8840U",
      "GPU": "Radeon 780M Graphics",
      "RAM": "32GB LPDDR5X",
      "Storage": "1TB NVMe Gen4",
      "Display": "14\" WUXGA Low-Power IPS",
      "Battery/OS": "57Wh / Windows 11 Pro"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80&item=48"
  },
  {
    "id": 49,
    "name": "ThinkPad X1 Yoga Gen 8",
    "brand": "Lenovo ThinkPad",
    "category": "Business Laptops",
    "price": 1339,
    "originalPrice": 1450,
    "rating": 4.3,
    "reviewsCount": 506,
    "specs": {
      "CPU": "Intel Core i7-1370P",
      "GPU": "Intel Iris Xe Graphics",
      "RAM": "16GB LPDDR5",
      "Storage": "512GB NVMe Gen4",
      "Display": "14\" WUXGA Touch Convertible",
      "Battery/OS": "57Wh / Windows 11 Pro"
    },
    "badge": "New",
    "imageUrl": "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80&item=49"
  },
  {
    "id": 50,
    "name": "EliteBook 840 G11",
    "brand": "HP",
    "category": "Business Laptops",
    "price": 1434,
    "originalPrice": 1550,
    "rating": 4.3,
    "reviewsCount": 55,
    "specs": {
      "CPU": "Intel Core Ultra 7 155H",
      "GPU": "Intel Arc Graphics",
      "RAM": "32GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "14\" WUXGA 120Hz IPS",
      "Battery/OS": "56Wh / Windows 11 Pro"
    },
    "badge": "Top Rated",
    "imageUrl": "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80&item=50"
  },
  {
    "id": 51,
    "name": "EliteBook 1040 G11",
    "brand": "HP",
    "category": "Business Laptops",
    "price": 1529,
    "originalPrice": 1800,
    "rating": 4.3,
    "reviewsCount": 84,
    "specs": {
      "CPU": "Intel Core Ultra 7 165H",
      "GPU": "Intel Arc Graphics",
      "RAM": "32GB LPDDR5X",
      "Storage": "1TB NVMe Gen4",
      "Display": "14\" 2.8K OLED Wolf Security",
      "Battery/OS": "56Wh / Windows 11 Pro"
    },
    "badge": "Best Seller",
    "imageUrl": "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=900&q=80&item=51"
  },
  {
    "id": 52,
    "name": "Latitude 7450 Ultralight",
    "brand": "Dell",
    "category": "Business Laptops",
    "price": 1624,
    "originalPrice": 1750,
    "rating": 4.3,
    "reviewsCount": 113,
    "specs": {
      "CPU": "Intel Core Ultra 7 165U",
      "GPU": "Intel Integrated Graphics",
      "RAM": "32GB LPDDR5",
      "Storage": "512GB NVMe Gen4",
      "Display": "14\" QHD+ ComfortView+",
      "Battery/OS": "57Wh / Windows 11 Pro"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=900&q=80&item=52"
  },
  {
    "id": 53,
    "name": "Latitude 9450 2-in-1",
    "brand": "Dell",
    "category": "Business Laptops",
    "price": 1719,
    "originalPrice": 1860,
    "rating": 4.3,
    "reviewsCount": 142,
    "specs": {
      "CPU": "Intel Core Ultra 7 165U",
      "GPU": "Intel Integrated Graphics",
      "RAM": "32GB LPDDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "14\" QHD+ Zero-Lattice",
      "Battery/OS": "60Wh / Windows 11 Pro"
    },
    "badge": "Flagship",
    "imageUrl": "https://images.unsplash.com/photo-1483058712412-4245e9b90334?auto=format&fit=crop&w=900&q=80&item=53"
  },
  {
    "id": 54,
    "name": "ExpertBook B9 OLED",
    "brand": "ASUS",
    "category": "Business Laptops",
    "price": 1814,
    "originalPrice": 2140,
    "rating": 4.3,
    "reviewsCount": 171,
    "specs": {
      "CPU": "Intel Core i7-1355U",
      "GPU": "Intel Iris Xe Graphics",
      "RAM": "32GB LPDDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "14\" WQXGA+ OLED 990g",
      "Battery/OS": "66Wh / Windows 11 Pro"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=80&item=54"
  },
  {
    "id": 55,
    "name": "Surface Laptop for Business",
    "brand": "Microsoft Surface",
    "category": "Business Laptops",
    "price": 1909,
    "originalPrice": 2060,
    "rating": 4.3,
    "reviewsCount": 200,
    "specs": {
      "CPU": "Intel Core Ultra 7 165H",
      "GPU": "Intel Arc Graphics",
      "RAM": "16GB LPDDR5X",
      "Storage": "512GB NVMe Gen4",
      "Display": "15\" PixelSense Touch",
      "Battery/OS": "65Wh / Windows 11 Pro"
    },
    "badge": "Top Rated",
    "imageUrl": "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=900&q=80&item=55"
  },
  {
    "id": 56,
    "name": "ThinkPad P16s Gen 2",
    "brand": "Lenovo ThinkPad",
    "category": "Business Laptops",
    "price": 2004,
    "originalPrice": 2160,
    "rating": 4.3,
    "reviewsCount": 229,
    "specs": {
      "CPU": "Intel Core i7-1370P",
      "GPU": "NVIDIA RTX A500 4GB",
      "RAM": "32GB LPDDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "16\" WUXGA IPS",
      "Battery/OS": "86Wh / Windows 11 Pro"
    },
    "badge": "Best Seller",
    "imageUrl": "https://images.unsplash.com/photo-1516387938699-a93567ec168e?auto=format&fit=crop&w=900&q=80&item=56"
  },
  {
    "id": 57,
    "name": "EliteBook 860 G11",
    "brand": "HP",
    "category": "Business Laptops",
    "price": 2099,
    "originalPrice": 2480,
    "rating": 4.3,
    "reviewsCount": 258,
    "specs": {
      "CPU": "Intel Core Ultra 7 155H",
      "GPU": "Intel Arc Graphics",
      "RAM": "16GB DDR5",
      "Storage": "512GB NVMe Gen4",
      "Display": "16\" WUXGA IPS",
      "Battery/OS": "56Wh / Windows 11 Pro"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1542393545-10f5cde2c810?auto=format&fit=crop&w=900&q=80&item=57"
  },
  {
    "id": 58,
    "name": "Latitude 5550",
    "brand": "Dell",
    "category": "Business Laptops",
    "price": 2194,
    "originalPrice": 2370,
    "rating": 4.3,
    "reviewsCount": 287,
    "specs": {
      "CPU": "Intel Core Ultra 5 135U",
      "GPU": "Intel Integrated Graphics",
      "RAM": "16GB DDR5",
      "Storage": "512GB NVMe Gen4",
      "Display": "15.6\" FHD IPS",
      "Battery/OS": "54Wh / Windows 11 Pro"
    },
    "badge": "Flagship",
    "imageUrl": "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=900&q=80&item=58"
  },
  {
    "id": 59,
    "name": "ExpertBook B5 Flip",
    "brand": "ASUS",
    "category": "Business Laptops",
    "price": 2289,
    "originalPrice": 2470,
    "rating": 4.3,
    "reviewsCount": 316,
    "specs": {
      "CPU": "Intel Core i7-1360P",
      "GPU": "Intel Iris Xe Graphics",
      "RAM": "16GB DDR5",
      "Storage": "512GB NVMe Gen4",
      "Display": "14\" FHD Touch 360",
      "Battery/OS": "63Wh / Windows 11 Pro"
    },
    "badge": "New",
    "imageUrl": "https://images.unsplash.com/photo-1573164574572-cb89e39749b4?auto=format&fit=crop&w=900&q=80&item=59"
  },
  {
    "id": 60,
    "name": "ThinkPad T16 Gen 2",
    "brand": "Lenovo ThinkPad",
    "category": "Business Laptops",
    "price": 2384,
    "originalPrice": 2810,
    "rating": 4.3,
    "reviewsCount": 345,
    "specs": {
      "CPU": "AMD Ryzen 7 PRO 7840U",
      "GPU": "Radeon 780M Graphics",
      "RAM": "32GB LPDDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "16\" WUXGA IPS",
      "Battery/OS": "86Wh / Windows 11 Pro"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80&item=60"
  },
  {
    "id": 61,
    "name": "EliteBook 640 G11",
    "brand": "HP",
    "category": "Business Laptops",
    "price": 2479,
    "originalPrice": 2680,
    "rating": 4.3,
    "reviewsCount": 374,
    "specs": {
      "CPU": "Intel Core Ultra 5 125U",
      "GPU": "Intel Integrated Graphics",
      "RAM": "16GB DDR5",
      "Storage": "512GB NVMe Gen4",
      "Display": "14\" WUXGA IPS",
      "Battery/OS": "56Wh / Windows 11 Pro"
    },
    "badge": "Best Seller",
    "imageUrl": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80&item=61"
  },
  {
    "id": 62,
    "name": "ROG Strix GT35",
    "brand": "ASUS ROG",
    "category": "Desktop PCs",
    "price": 1399,
    "originalPrice": 1510,
    "rating": 4.3,
    "reviewsCount": 403,
    "specs": {
      "CPU": "Intel Core i9-14900KF",
      "GPU": "NVIDIA RTX 4090 24GB",
      "RAM": "64GB DDR5",
      "Storage": "2TB NVMe + 2TB HDD",
      "Display": "Tower Desktop (No Monitor)",
      "Battery/OS": "1000W 80+ Gold / Win 11 Pro"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80&item=62"
  },
  {
    "id": 63,
    "name": "MEG Trident X2",
    "brand": "MSI",
    "category": "Desktop PCs",
    "price": 1589,
    "originalPrice": 1880,
    "rating": 4.3,
    "reviewsCount": 432,
    "specs": {
      "CPU": "Intel Core i9-14900KF",
      "GPU": "NVIDIA RTX 4080 SUPER 16GB",
      "RAM": "32GB DDR5",
      "Storage": "2TB NVMe Gen4",
      "Display": "Compact Gaming Tower",
      "Battery/OS": "1000W ATX 3.0 / Win 11 Home"
    },
    "badge": "Flagship",
    "imageUrl": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80&item=63"
  },
  {
    "id": 64,
    "name": "Aurora R16",
    "brand": "Alienware",
    "category": "Desktop PCs",
    "price": 1779,
    "originalPrice": 1920,
    "rating": 4.3,
    "reviewsCount": 461,
    "specs": {
      "CPU": "Intel Core i9-14900F",
      "GPU": "NVIDIA RTX 4070 Ti SUPER 16GB",
      "RAM": "32GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "Legend 3.0 Cryo-Tech Tower",
      "Battery/OS": "1000W Platinum / Win 11 Home"
    },
    "badge": "New",
    "imageUrl": "https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=900&q=80&item=64"
  },
  {
    "id": 65,
    "name": "Legion Tower 7i Gen 8",
    "brand": "Lenovo",
    "category": "Desktop PCs",
    "price": 1969,
    "originalPrice": 2130,
    "rating": 4.3,
    "reviewsCount": 490,
    "specs": {
      "CPU": "Intel Core i9-14900KF",
      "GPU": "NVIDIA RTX 4080 SUPER 16GB",
      "RAM": "64GB DDR5",
      "Storage": "2TB NVMe Gen4",
      "Display": "34L ARGB Glass Tower",
      "Battery/OS": "1200W 80+ Gold / Win 11 Home"
    },
    "badge": "Top Rated",
    "imageUrl": "https://images.unsplash.com/photo-1544197150-b99a544bc727?auto=format&fit=crop&w=900&q=80&item=65"
  },
  {
    "id": 66,
    "name": "Omen 45L GT22",
    "brand": "HP",
    "category": "Desktop PCs",
    "price": 2159,
    "originalPrice": 2550,
    "rating": 4.3,
    "reviewsCount": 519,
    "specs": {
      "CPU": "AMD Ryzen 9 7950X",
      "GPU": "NVIDIA RTX 4090 24GB",
      "RAM": "64GB DDR5",
      "Storage": "2TB NVMe Gen4",
      "Display": "Cryo Chamber Tower",
      "Battery/OS": "1200W 80+ Gold / Win 11 Pro"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=80&item=66"
  },
  {
    "id": 67,
    "name": "MPG Codex R2",
    "brand": "MSI",
    "category": "Desktop PCs",
    "price": 2349,
    "originalPrice": 2540,
    "rating": 4.3,
    "reviewsCount": 68,
    "specs": {
      "CPU": "Intel Core i7-14700F",
      "GPU": "NVIDIA RTX 4060 Ti 8GB",
      "RAM": "16GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "Tempered Glass Tower",
      "Battery/OS": "750W 80+ Gold / Win 11 Home"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=80&item=67"
  },
  {
    "id": 68,
    "name": "ROG Strix G16CH",
    "brand": "ASUS ROG",
    "category": "Desktop PCs",
    "price": 2539,
    "originalPrice": 2740,
    "rating": 4.3,
    "reviewsCount": 97,
    "specs": {
      "CPU": "Intel Core i7-14700F",
      "GPU": "NVIDIA RTX 4070 12GB",
      "RAM": "32GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "27L Gaming Desktop",
      "Battery/OS": "750W 80+ Gold / Win 11 Home"
    },
    "badge": "Flagship",
    "imageUrl": "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80&item=68"
  },
  {
    "id": 69,
    "name": "Aurora R15 Ryzen",
    "brand": "Alienware",
    "category": "Desktop PCs",
    "price": 2729,
    "originalPrice": 3220,
    "rating": 4.3,
    "reviewsCount": 126,
    "specs": {
      "CPU": "AMD Ryzen 9 7900X",
      "GPU": "NVIDIA RTX 4080 16GB",
      "RAM": "32GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "Liquid-Cooled Tower",
      "Battery/OS": "1000W Platinum / Win 11 Home"
    },
    "badge": "New",
    "imageUrl": "https://images.unsplash.com/photo-1561070791-3634174e7747?auto=format&fit=crop&w=900&q=80&item=69"
  },
  {
    "id": 70,
    "name": "Legion Tower 5i",
    "brand": "Lenovo",
    "category": "Desktop PCs",
    "price": 2919,
    "originalPrice": 3150,
    "rating": 4.3,
    "reviewsCount": 155,
    "specs": {
      "CPU": "Intel Core i7-14700F",
      "GPU": "NVIDIA RTX 4060 8GB",
      "RAM": "16GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "26L Gaming Desktop",
      "Battery/OS": "850W 80+ Gold / Win 11 Home"
    },
    "badge": "Top Rated",
    "imageUrl": "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=80&item=70"
  },
  {
    "id": 71,
    "name": "Omen 25L GT15",
    "brand": "HP",
    "category": "Desktop PCs",
    "price": 3109,
    "originalPrice": 3360,
    "rating": 4.3,
    "reviewsCount": 184,
    "specs": {
      "CPU": "Intel Core i7-14700F",
      "GPU": "NVIDIA RTX 4060 Ti 8GB",
      "RAM": "32GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "Compact Gaming Tower",
      "Battery/OS": "800W 80+ Gold / Win 11 Home"
    },
    "badge": "Best Seller",
    "imageUrl": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80&item=71"
  },
  {
    "id": 72,
    "name": "Aegis RS",
    "brand": "MSI",
    "category": "Desktop PCs",
    "price": 3299,
    "originalPrice": 3890,
    "rating": 4.3,
    "reviewsCount": 213,
    "specs": {
      "CPU": "Intel Core i9-14900KF",
      "GPU": "NVIDIA RTX 4090 24GB",
      "RAM": "64GB DDR5",
      "Storage": "2TB NVMe Gen4",
      "Display": "Full Tower Workstation/Game",
      "Battery/OS": "1000W ATX 3.0 / Win 11 Pro"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80&item=72"
  },
  {
    "id": 73,
    "name": "ROG Strix G13CHR",
    "brand": "ASUS ROG",
    "category": "Desktop PCs",
    "price": 3489,
    "originalPrice": 3770,
    "rating": 4.3,
    "reviewsCount": 242,
    "specs": {
      "CPU": "Intel Core i5-14400F",
      "GPU": "NVIDIA RTX 4060 8GB",
      "RAM": "16GB DDR5",
      "Storage": "512GB NVMe Gen4",
      "Display": "Entry Gaming Desktop",
      "Battery/OS": "500W 80+ Bronze / Win 11 Home"
    },
    "badge": "Flagship",
    "imageUrl": "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80&item=73"
  },
  {
    "id": 74,
    "name": "Alienware Aurora R16 RTX 4090",
    "brand": "Alienware",
    "category": "Desktop PCs",
    "price": 3679,
    "originalPrice": 3970,
    "rating": 4.3,
    "reviewsCount": 271,
    "specs": {
      "CPU": "Intel Core i9-14900KF",
      "GPU": "NVIDIA RTX 4090 24GB",
      "RAM": "64GB DDR5",
      "Storage": "4TB NVMe RAID",
      "Display": "Flagship Legend 3.0 Tower",
      "Battery/OS": "1000W Platinum / Win 11 Pro"
    },
    "badge": "New",
    "imageUrl": "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80&item=74"
  },
  {
    "id": 75,
    "name": "Legion Tower 7i Creator",
    "brand": "Lenovo",
    "category": "Desktop PCs",
    "price": 3869,
    "originalPrice": 4570,
    "rating": 4.3,
    "reviewsCount": 300,
    "specs": {
      "CPU": "Intel Core i9-14900K",
      "GPU": "NVIDIA RTX 4090 24GB",
      "RAM": "128GB DDR5",
      "Storage": "4TB NVMe Gen4",
      "Display": "Studio & AI Desktop",
      "Battery/OS": "1200W 80+ Gold / Win 11 Pro"
    },
    "badge": "Top Rated",
    "imageUrl": "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80&item=75"
  },
  {
    "id": 76,
    "name": "HP Victus 15L",
    "brand": "HP",
    "category": "Desktop PCs",
    "price": 4059,
    "originalPrice": 4380,
    "rating": 4.3,
    "reviewsCount": 329,
    "specs": {
      "CPU": "Intel Core i5-14400F",
      "GPU": "NVIDIA RTX 4060 8GB",
      "RAM": "16GB DDR4",
      "Storage": "512GB NVMe",
      "Display": "Compact Desktop",
      "Battery/OS": "500W 80+ Gold / Win 11 Home"
    },
    "badge": "Best Seller",
    "imageUrl": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80&item=76"
  },
  {
    "id": 77,
    "name": "ThinkStation P8",
    "brand": "Lenovo ThinkPad",
    "category": "Workstations",
    "price": 2299,
    "originalPrice": 2480,
    "rating": 4.3,
    "reviewsCount": 358,
    "specs": {
      "CPU": "AMD Threadripper PRO 7975WX",
      "GPU": "NVIDIA RTX 6000 Ada 48GB",
      "RAM": "128GB ECC DDR5",
      "Storage": "4TB PCIe Gen5 SSD",
      "Display": "Tower Workstation",
      "Battery/OS": "1400W Platinum / Win 11 Pro"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=900&q=80&item=77"
  },
  {
    "id": 78,
    "name": "Precision 5860 Tower",
    "brand": "Dell",
    "category": "Workstations",
    "price": 2539,
    "originalPrice": 3000,
    "rating": 4.3,
    "reviewsCount": 387,
    "specs": {
      "CPU": "Intel Xeon w7-2495X",
      "GPU": "NVIDIA RTX 5000 Ada 32GB",
      "RAM": "128GB ECC DDR5",
      "Storage": "2TB NVMe Gen4",
      "Display": "Compact Workstation Tower",
      "Battery/OS": "1400W Platinum / Win 11 Pro"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80&item=78"
  },
  {
    "id": 79,
    "name": "Z8 Fury G5",
    "brand": "HP",
    "category": "Workstations",
    "price": 2779,
    "originalPrice": 3000,
    "rating": 4.3,
    "reviewsCount": 416,
    "specs": {
      "CPU": "Intel Xeon w9-3495X",
      "GPU": "NVIDIA RTX 6000 Ada 48GB",
      "RAM": "256GB ECC DDR5",
      "Storage": "4TB NVMe Gen4",
      "Display": "Dual-Socket Render Tower",
      "Battery/OS": "2250W Redundant / Win 11 Pro"
    },
    "badge": "New",
    "imageUrl": "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80&item=79"
  },
  {
    "id": 80,
    "name": "Mac Studio M2 Ultra",
    "brand": "Apple",
    "category": "Workstations",
    "price": 3019,
    "originalPrice": 3260,
    "rating": 4.3,
    "reviewsCount": 445,
    "specs": {
      "CPU": "Apple M2 Ultra (24-Core CPU)",
      "GPU": "Apple M2 Ultra 76-Core GPU",
      "RAM": "192GB Unified",
      "Storage": "4TB SSD",
      "Display": "Compact Aluminum Desktop",
      "Battery/OS": "Integrated PSU / macOS Sequoia"
    },
    "badge": "Top Rated",
    "imageUrl": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80&item=80"
  },
  {
    "id": 81,
    "name": "Mac Pro Tower M2 Ultra",
    "brand": "Apple",
    "category": "Workstations",
    "price": 3259,
    "originalPrice": 3850,
    "rating": 4.3,
    "reviewsCount": 474,
    "specs": {
      "CPU": "Apple M2 Ultra (24-Core CPU)",
      "GPU": "Apple M2 Ultra 76-Core GPU",
      "RAM": "192GB Unified",
      "Storage": "2TB SSD",
      "Display": "Expandable PCIe Tower",
      "Battery/OS": "1400W PSU / macOS Sequoia"
    },
    "badge": "Best Seller",
    "imageUrl": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80&item=81"
  },
  {
    "id": 82,
    "name": "ProArt Station PD5",
    "brand": "ASUS",
    "category": "Workstations",
    "price": 3499,
    "originalPrice": 3780,
    "rating": 4.3,
    "reviewsCount": 503,
    "specs": {
      "CPU": "Intel Core i9-13900",
      "GPU": "NVIDIA RTX A4000 16GB",
      "RAM": "64GB DDR5",
      "Storage": "2TB NVMe + 2TB HDD",
      "Display": "3D & Video Creator Tower",
      "Battery/OS": "750W 80+ Gold / Win 11 Pro"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80&item=82"
  },
  {
    "id": 83,
    "name": "ThinkPad P1 Gen 7",
    "brand": "Lenovo ThinkPad",
    "category": "Workstations",
    "price": 3739,
    "originalPrice": 4040,
    "rating": 4.3,
    "reviewsCount": 52,
    "specs": {
      "CPU": "Intel Core Ultra 9 185H",
      "GPU": "NVIDIA RTX 3000 Ada 8GB",
      "RAM": "64GB LPDDR5X",
      "Storage": "2TB NVMe Gen4",
      "Display": "16\" WQUXGA Mobile WS",
      "Battery/OS": "90Wh / Windows 11 Pro"
    },
    "badge": "Flagship",
    "imageUrl": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80&item=83"
  },
  {
    "id": 84,
    "name": "Precision 7680",
    "brand": "Dell",
    "category": "Workstations",
    "price": 3979,
    "originalPrice": 4700,
    "rating": 4.3,
    "reviewsCount": 81,
    "specs": {
      "CPU": "Intel Core i9-14900HX",
      "GPU": "NVIDIA RTX 5000 Ada 16GB",
      "RAM": "64GB DDR5",
      "Storage": "2TB NVMe Gen4",
      "Display": "16\" FHD+ Mobile Workstation",
      "Battery/OS": "93Wh / Windows 11 Pro"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1542744094-24638eff58fb?auto=format&fit=crop&w=900&q=80&item=84"
  },
  {
    "id": 85,
    "name": "ZBook Fury 16 G11",
    "brand": "HP",
    "category": "Workstations",
    "price": 4219,
    "originalPrice": 4560,
    "rating": 4.3,
    "reviewsCount": 110,
    "specs": {
      "CPU": "Intel Core i9-14900HX",
      "GPU": "NVIDIA RTX 4000 Ada 12GB",
      "RAM": "64GB DDR5",
      "Storage": "2TB NVMe Gen4",
      "Display": "16\" WQUXGA DreamColor",
      "Battery/OS": "95Wh / Windows 11 Pro"
    },
    "badge": "Top Rated",
    "imageUrl": "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=900&q=80&item=85"
  },
  {
    "id": 86,
    "name": "Mac Studio M2 Max",
    "brand": "Apple",
    "category": "Workstations",
    "price": 4459,
    "originalPrice": 4820,
    "rating": 4.3,
    "reviewsCount": 139,
    "specs": {
      "CPU": "Apple M2 Max (12-Core CPU)",
      "GPU": "Apple M2 Max 38-Core GPU",
      "RAM": "64GB Unified",
      "Storage": "1TB SSD",
      "Display": "Compact Studio Desktop",
      "Battery/OS": "Integrated PSU / macOS Sequoia"
    },
    "badge": "Best Seller",
    "imageUrl": "https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=900&q=80&item=86"
  },
  {
    "id": 87,
    "name": "Precision 3680 Tower",
    "brand": "Dell",
    "category": "Workstations",
    "price": 4699,
    "originalPrice": 5540,
    "rating": 4.3,
    "reviewsCount": 168,
    "specs": {
      "CPU": "Intel Core i9-14900K",
      "GPU": "NVIDIA RTX 4000 SFF Ada 20GB",
      "RAM": "64GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "Expandable Tower WS",
      "Battery/OS": "1000W Platinum / Win 11 Pro"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1520881367855-138b48487d9e?auto=format&fit=crop&w=900&q=80&item=87"
  },
  {
    "id": 88,
    "name": "ZBook Studio 16 G11",
    "brand": "HP",
    "category": "Workstations",
    "price": 4939,
    "originalPrice": 5330,
    "rating": 4.3,
    "reviewsCount": 197,
    "specs": {
      "CPU": "Intel Core Ultra 9 185H",
      "GPU": "NVIDIA RTX 3000 Ada 8GB",
      "RAM": "32GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "16\" 4K DreamColor Mobile WS",
      "Battery/OS": "86Wh / Windows 11 Pro"
    },
    "badge": "Flagship",
    "imageUrl": "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80&item=88"
  },
  {
    "id": 89,
    "name": "ThinkStation P3 Tower",
    "brand": "Lenovo ThinkPad",
    "category": "Workstations",
    "price": 5179,
    "originalPrice": 5590,
    "rating": 4.3,
    "reviewsCount": 226,
    "specs": {
      "CPU": "Intel Core i9-14900K",
      "GPU": "NVIDIA RTX A2000 12GB",
      "RAM": "64GB DDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "CAD & Engineering Tower",
      "Battery/OS": "1100W Platinum / Win 11 Pro"
    },
    "badge": "New",
    "imageUrl": "https://images.unsplash.com/photo-1507206130118-b5907f81d43b?auto=format&fit=crop&w=900&q=80&item=89"
  },
  {
    "id": 90,
    "name": "ProArt PA90",
    "brand": "ASUS",
    "category": "Workstations",
    "price": 5419,
    "originalPrice": 6390,
    "rating": 4.3,
    "reviewsCount": 255,
    "specs": {
      "CPU": "Intel Core i9-9900K",
      "GPU": "NVIDIA Quadro RTX 4000 8GB",
      "RAM": "32GB DDR4",
      "Storage": "1TB NVMe + 2TB HDD",
      "Display": "Cylindrical Studio WS",
      "Battery/OS": "650W 80+ Platinum / Win 11 Pro"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=900&q=80&item=90"
  },
  {
    "id": 91,
    "name": "Precision 5690",
    "brand": "Dell",
    "category": "Workstations",
    "price": 5659,
    "originalPrice": 6110,
    "rating": 4.3,
    "reviewsCount": 284,
    "specs": {
      "CPU": "Intel Core Ultra 9 185H",
      "GPU": "NVIDIA RTX 3000 Ada 8GB",
      "RAM": "32GB LPDDR5X",
      "Storage": "1TB NVMe Gen4",
      "Display": "16.5\" OLED Mobile WS",
      "Battery/OS": "99.5Wh / Windows 11 Pro"
    },
    "badge": "Best Seller",
    "imageUrl": "https://images.unsplash.com/photo-1537884944318-390069bb8665?auto=format&fit=crop&w=900&q=80&item=91"
  },
  {
    "id": 92,
    "name": "iMac 24\" M4 (10-Core GPU)",
    "brand": "Apple",
    "category": "All-in-One PCs",
    "price": 949,
    "originalPrice": 1020,
    "rating": 4.3,
    "reviewsCount": 313,
    "specs": {
      "CPU": "Apple M4 (10-Core CPU)",
      "GPU": "Apple M4 10-Core GPU",
      "RAM": "24GB Unified",
      "Storage": "512GB SSD",
      "Display": "24\" 4.5K Retina Display",
      "Battery/OS": "143W PSU / macOS Sequoia"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=900&q=80&item=92"
  },
  {
    "id": 93,
    "name": "iMac 24\" M3 (8-Core GPU)",
    "brand": "Apple",
    "category": "All-in-One PCs",
    "price": 1074,
    "originalPrice": 1270,
    "rating": 4.3,
    "reviewsCount": 342,
    "specs": {
      "CPU": "Apple M3 (8-Core CPU)",
      "GPU": "Apple M3 8-Core GPU",
      "RAM": "16GB Unified",
      "Storage": "512GB SSD",
      "Display": "24\" 4.5K Retina Display",
      "Battery/OS": "143W PSU / macOS Sequoia"
    },
    "badge": "Flagship",
    "imageUrl": "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=900&q=80&item=93"
  },
  {
    "id": 94,
    "name": "Envy Move 23.8\" AIO",
    "brand": "HP",
    "category": "All-in-One PCs",
    "price": 1199,
    "originalPrice": 1290,
    "rating": 4.3,
    "reviewsCount": 371,
    "specs": {
      "CPU": "Intel Core i5-1335U",
      "GPU": "Intel Iris Xe Graphics",
      "RAM": "16GB LPDDR5",
      "Storage": "1TB NVMe SSD",
      "Display": "23.8\" QHD Touch Portable AIO",
      "Battery/OS": "Battery + AC / Win 11 Home"
    },
    "badge": "New",
    "imageUrl": "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=900&q=80&item=94"
  },
  {
    "id": 95,
    "name": "Yoga AIO 9i 32\"",
    "brand": "Lenovo",
    "category": "All-in-One PCs",
    "price": 1324,
    "originalPrice": 1430,
    "rating": 4.3,
    "reviewsCount": 400,
    "specs": {
      "CPU": "Intel Core i9-13900H",
      "GPU": "NVIDIA RTX 4050 6GB",
      "RAM": "32GB LPDDR5",
      "Storage": "1TB NVMe Gen4",
      "Display": "31.5\" 4K Borderless Display",
      "Battery/OS": "280W PSU / Win 11 Home"
    },
    "badge": "Top Rated",
    "imageUrl": "https://images.unsplash.com/photo-1550439062-609e1531270e?auto=format&fit=crop&w=900&q=80&item=95"
  },
  {
    "id": 96,
    "name": "Inspiron 27 All-in-One",
    "brand": "Dell",
    "category": "All-in-One PCs",
    "price": 1449,
    "originalPrice": 1710,
    "rating": 4.3,
    "reviewsCount": 429,
    "specs": {
      "CPU": "Intel Core 7 150U",
      "GPU": "Intel Integrated Graphics",
      "RAM": "16GB DDR5",
      "Storage": "1TB NVMe SSD",
      "Display": "27\" FHD InfinityEdge Touch",
      "Battery/OS": "130W PSU / Win 11 Home"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=900&q=80&item=96"
  },
  {
    "id": 97,
    "name": "Modern AM273QP AI",
    "brand": "MSI",
    "category": "All-in-One PCs",
    "price": 1574,
    "originalPrice": 1700,
    "rating": 4.3,
    "reviewsCount": 458,
    "specs": {
      "CPU": "Intel Core Ultra 7 155H",
      "GPU": "Intel Arc Graphics",
      "RAM": "16GB DDR5",
      "Storage": "1TB NVMe SSD",
      "Display": "27\" QHD IPS 100Hz AIO",
      "Battery/OS": "150W PSU / Windows 11 Pro"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?auto=format&fit=crop&w=900&q=80&item=97"
  },
  {
    "id": 98,
    "name": "OptiPlex 24 All-in-One",
    "brand": "Dell",
    "category": "All-in-One PCs",
    "price": 1699,
    "originalPrice": 1830,
    "rating": 4.3,
    "reviewsCount": 487,
    "specs": {
      "CPU": "Intel Core i7-14700",
      "GPU": "Intel UHD Graphics 770",
      "RAM": "32GB DDR5",
      "Storage": "1TB NVMe SSD",
      "Display": "23.8\" FHD IPS Enterprise AIO",
      "Battery/OS": "160W PSU / Windows 11 Pro"
    },
    "badge": "Flagship",
    "imageUrl": "https://images.unsplash.com/photo-1580894908361-967195033e22?auto=format&fit=crop&w=900&q=80&item=98"
  },
  {
    "id": 99,
    "name": "ProOne 240 G10 AIO",
    "brand": "HP",
    "category": "All-in-One PCs",
    "price": 1824,
    "originalPrice": 2150,
    "rating": 4.3,
    "reviewsCount": 516,
    "specs": {
      "CPU": "Intel Core i7-1355U",
      "GPU": "Intel Iris Xe Graphics",
      "RAM": "16GB DDR4",
      "Storage": "512GB NVMe SSD",
      "Display": "23.8\" FHD IPS All-in-One",
      "Battery/OS": "120W PSU / Windows 11 Pro"
    },
    "badge": "New",
    "imageUrl": "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=900&q=80&item=99"
  },
  {
    "id": 100,
    "name": "IdeaCentre AIO 27\"",
    "brand": "Lenovo",
    "category": "All-in-One PCs",
    "price": 1949,
    "originalPrice": 2100,
    "rating": 4.3,
    "reviewsCount": 65,
    "specs": {
      "CPU": "Intel Core i7-13620H",
      "GPU": "Intel UHD Graphics",
      "RAM": "16GB DDR5",
      "Storage": "1TB NVMe SSD",
      "Display": "27\" FHD IPS Borderless AIO",
      "Battery/OS": "135W PSU / Windows 11 Home"
    },
    "badge": "Top Rated",
    "imageUrl": "https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=900&q=80&item=100"
  },
  {
    "id": 101,
    "name": "iMac 24\" M4 32GB",
    "brand": "Apple",
    "category": "All-in-One PCs",
    "price": 2074,
    "originalPrice": 2240,
    "rating": 4.3,
    "reviewsCount": 94,
    "specs": {
      "CPU": "Apple M4 (10-Core CPU)",
      "GPU": "Apple M4 10-Core GPU",
      "RAM": "32GB Unified",
      "Storage": "1TB SSD",
      "Display": "24\" 4.5K Retina Display",
      "Battery/OS": "143W PSU / macOS Sequoia"
    },
    "badge": "Best Seller",
    "imageUrl": "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=900&q=80&item=101"
  },
  {
    "id": 102,
    "name": "Modern AM242P AI",
    "brand": "MSI",
    "category": "All-in-One PCs",
    "price": 2199,
    "originalPrice": 2590,
    "rating": 4.3,
    "reviewsCount": 123,
    "specs": {
      "CPU": "Intel Core Ultra 5 125H",
      "GPU": "Intel Arc Graphics",
      "RAM": "16GB DDR5",
      "Storage": "512GB NVMe SSD",
      "Display": "23.8\" FHD IPS 100Hz AIO",
      "Battery/OS": "120W PSU / Windows 11 Home"
    },
    "badge": "Sale",
    "imageUrl": "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=80&item=102"
  },
  {
    "id": 103,
    "name": "Inspiron 24 All-in-One",
    "brand": "Dell",
    "category": "All-in-One PCs",
    "price": 2324,
    "originalPrice": 2510,
    "rating": 4.3,
    "reviewsCount": 152,
    "specs": {
      "CPU": "Intel Core 5 120U",
      "GPU": "Intel Integrated Graphics",
      "RAM": "16GB DDR5",
      "Storage": "512GB NVMe SSD",
      "Display": "23.8\" FHD Touch AIO",
      "Battery/OS": "90W PSU / Windows 11 Home"
    },
    "badge": "Flagship",
    "imageUrl": "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&w=900&q=80&item=103"
  }
];
