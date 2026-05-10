import {
  Box,
  Button,
  Card,
  Chip,
  Grid,
  Stack,
  Tab,
  Tabs,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  useMediaQuery,
} from '@mui/material';
import LocationOnIcon from '@mui/icons-material/esm/LocationOn';
import MyLocationIcon from '@mui/icons-material/esm/MyLocation';
import AutoAwesomeIcon from '@mui/icons-material/esm/AutoAwesome';
import AddShoppingCartIcon from '@mui/icons-material/esm/AddShoppingCart';
import { useEffect, useMemo, useState } from 'react';
import { requestOpenRouter } from '../api/openrouter';
import { useAppContext } from '../context/AppContext';

type Buyer = {
  id: number;
  name: string;
  type: string;
  category: string[];
  distance: number;
  rating: number;
  isOpen: boolean;
  phone: string;
  address: string;
  mapLink: string;
};

const products = ['Fresh Produce', 'Juice', 'Pickle', 'Powder', 'Compost', 'Cattle Feed', 'Chips & Dried'];

const sampleBuyers: Buyer[] = [
  {
    id: 1,
    name: 'Kashthuri Super Market',
    type: 'Supermarket',
    category: ['Fresh Produce', 'Pickle', 'Chips & Dried'],
    distance: 1.4,
    rating: 4.4,
    isOpen: true,
    phone: '+91 98880 22331',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/Namma+Nuts+-+Komarapalayam+Outlet/@11.4343189,77.6908946,17z/data=!3m1!4b1!4m6!3m5!1s0x3ba96935e3758c9b:0x9156cd3aaaa13f74!8m2!3d11.4343189!4d77.6908946!16s%2Fg%2F11w4d7hkkc?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    id: 2,
    name: 'Liquidzz Juice Cafe',
    type: 'Juice Shop',
    category: ['Juice', ],
    distance: 2.1,
    rating: 4.5,
    isOpen: true,
    phone: '+91 98420 22110',
    address: 'erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/Liquidzz+Juice+Cafe/@11.3341227,77.5609291,12z/data=!4m10!1m2!2m1!1sjuice+shops+in+erode!3m6!1s0x3ba96f21fff91627:0x9e630b841fe06a0f!8m2!3d11.3341227!4d77.7051247!15sChRqdWljZSBzaG9wcyBpbiBlcm9kZVoWIhRqdWljZSBzaG9wcyBpbiBlcm9kZZIBCmp1aWNlX3Nob3DgAQA!16s%2Fg%2F1hc0zw4h4?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    id: 3,
    name: 'Sri Balaji Pickle Traders',
    type: 'Grocery Store',
    category: ['Pickle'],
    distance: 3.2,
    rating: 4.1,
    isOpen: true,
    phone: '+91 93456 12098',
    address: 'Tiruppur, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Sri+Balaji+Pickle+Traders+Tiruppur+Tamil+Nadu',
  },

 {
    id: 4,
    name: 'Sri Balaji Pickle Traders',
    type: 'Grocery Store',
    category: ['Pickle'],
    distance: 3.2,
    rating: 4.1,
    isOpen: true,
    phone: '+91 93456 12098',
    address: 'ERODE, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Sri+Balaji+Pickle+Traders+Tiruppur+Tamil+Nadu',
  },

   {
    id: 5,
    name: 'Erode Central market',
    type: 'Supermarket',
    category: ['Fresh Produce', 'Pickle', 'Chips & Dried'],
    distance: 1.4,
    rating: 4.4,
    isOpen: true,
    phone: '+91 98880 22331',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.co.in/maps/place/Erode+Central+market/@11.3435961,77.6713875,13z/data=!4m10!1m2!2m1!1ssupermarkets+in+erode!3m6!1s0x3ba96fd475388655:0xc070dce254a6216c!8m2!3d11.3506324!4d77.7185391!15sChVzdXBlcm1hcmtldHMgaW4gZXJvZGVaFyIVc3VwZXJtYXJrZXRzIGluIGVyb2RlkgELc3VwZXJtYXJrZXSaAURDaTlEUVVsUlFVTnZaRU5vZEhsalJqbHZUMjV3UzFKSWNGZGthbFpTVDBob1ZrNXJXbGhSTUVaM1kwaENhVlZWUlJBQuABAPoBBAgAED8!16s%2Fg%2F11tskz6dmj?authuser=0&entry=ttu&g_ep=EgoyMDI2MDUwMi4wIKXMDSoASAFQAw%3D%3D',
  },

  {
    id: 6,
    name: 'Sakthi Super Market',
    type: 'Supermarket',
    category: ['Fresh Produce', 'Pickle', 'Chips & Dried'],
    distance: 1.4,
    rating: 4.4,
    isOpen: true,
    phone: '+91 98880 22331',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.co.in/maps/place/Sakthi+Super+Market/@11.3435961,77.6713875,13z/data=!4m10!1m2!2m1!1ssupermarkets+in+erode!3m6!1s0x3ba96f3c684d969b:0x9292d6c3e0759d88!8m2!3d11.3389002!4d77.7145369!15sChVzdXBlcm1hcmtldHMgaW4gZXJvZGVaFyIVc3VwZXJtYXJrZXRzIGluIGVyb2RlkgELc3VwZXJtYXJrZXTgAQA!16s%2Fg%2F124sz763r?authuser=0&entry=ttu&g_ep=EgoyMDI2MDUwMi4wIKXMDSoASAFQAw%3D%3D',
  },
{
    id: 7,
    name: 'Reliance SMART Bazaar',
    type: 'Supermarket',
    category: ['Fresh Produce', 'Pickle', 'Chips & Dried'],
    distance: 1.4,
    rating: 4.4,
    isOpen: true,
    phone: '+91 98880 22331',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.co.in/maps/place/Reliance+SMART+Bazaar/@11.3339427,77.6333249,13z/data=!3m1!5s0x3ba96f220fbe8ca1:0x6dea9d2e86a93f17!4m10!1m2!2m1!1ssupermarkets+in+erode!3m6!1s0x3ba96f06404dcb07:0xcd496d7aed448ab6!8m2!3d11.3339427!4d77.7054227!15sChVzdXBlcm1hcmtldHMgaW4gZXJvZGVaFyIVc3VwZXJtYXJrZXRzIGluIGVyb2RlkgENZ3JvY2VyeV9zdG9yZeABAA!16s%2Fg%2F11lgrp58kx?authuser=0&entry=ttu&g_ep=EgoyMDI2MDUwMi4wIKXMDSoASAFQAw%3D%3D',
  },
{
    id: 8,
    name: 'City Mart',
    type: 'Supermarket',
    category: ['Fresh Produce', 'Pickle', 'Chips & Dried'],
    distance: 1.4,
    rating: 4.4,
    isOpen: true,
    phone: '+91 98880 22331',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.co.in/maps/place/City+Mart/@11.3339427,77.6333249,13z/data=!4m10!1m2!2m1!1ssupermarkets+in+erode!3m6!1s0x3ba96f6d928a3117:0xf2daad6472d5d94!8m2!3d11.3332605!4d77.7148305!15sChVzdXBlcm1hcmtldHMgaW4gZXJvZGVaFyIVc3VwZXJtYXJrZXRzIGluIGVyb2RlkgELc3VwZXJtYXJrZXTgAQA!16s%2Fg%2F11gblv02g2?authuser=0&entry=ttu&g_ep=EgoyMDI2MDUwMi4wIKXMDSoASAFQAw%3D%3D',
  },
{
    id: 9,
    name: 'Sri Devi Stores (Wholesale & Retail Grocery in Erode)',
    type: 'Supermarket',
    category: ['Fresh Produce', 'Pickle', 'Chips & Dried'],
    distance: 1.4,
    rating: 4.4,
    isOpen: true,
    phone: '+91 98880 22331',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.co.in/maps/place/Sri+Devi+Stores+(Wholesale+%26+Retail+Grocery+in+Erode)/@11.3339427,77.6333249,13z/data=!4m10!1m2!2m1!1ssupermarkets+in+erode!3m6!1s0x3ba96f12b8fc2055:0x9425874d3f3a9b4!8m2!3d11.3486854!4d77.7177567!15sChVzdXBlcm1hcmtldHMgaW4gZXJvZGVaFyIVc3VwZXJtYXJrZXRzIGluIGVyb2RlkgEUaW5kaWFuX2dyb2Nlcnlfc3RvcmXgAQA!16s%2Fg%2F11n7cbfn4f?authuser=0&entry=ttu&g_ep=EgoyMDI2MDUwMi4wIKXMDSoASAFQAw%3D%3D',
  },
{
    id: 10,
    name: 'Reliance SMART Superstore',
    type: 'Supermarket',
    category: ['Fresh Produce', 'Pickle', 'Chips & Dried'],
    distance: 1.4,
    rating: 4.4,
    isOpen: true,
    phone: '+91 98880 22331',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.co.in/maps/place/Reliance+SMART+Superstore/@11.3339427,77.6333249,13z/data=!4m10!1m2!2m1!1ssupermarkets+in+erode!3m6!1s0x3ba96f18e3bb9395:0xb637697ada32d97f!8m2!3d11.3399121!4d77.712448!15sChVzdXBlcm1hcmtldHMgaW4gZXJvZGVaFyIVc3VwZXJtYXJrZXRzIGluIGVyb2RlkgELaHlwZXJtYXJrZXTgAQA!16s%2Fg%2F11v3j09v_s?authuser=0&entry=ttu&g_ep=EgoyMDI2MDUwMi4wIKXMDSoASAFQAw%3D%3D',
  },
{
    id: 11,
    name: 'Kashthuri Super Market',
    type: 'Supermarket',
    category: ['Fresh Produce', 'Pickle', 'Chips & Dried'],
    distance: 1.4,
    rating: 4.4,
    isOpen: true,
    phone: '+91 98880 22331',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/Kashthuri+Super+Market/@11.3575167,77.6638933,14z/data=!4m10!1m2!2m1!1ssupermarkets+in+erode!3m6!1s0x3ba968d56777fc5d:0x2f25600224e5259b!8m2!3d11.3575167!4d77.6999422!15sChVzdXBlcm1hcmtldHMgaW4gZXJvZGVaFyIVc3VwZXJtYXJrZXRzIGluIGVyb2RlkgENZ3JvY2VyeV9zdG9yZeABAA!16s%2Fg%2F11c6z_kftr?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
 {
    id: 12,
    name: 'Erode Farm to Juice',
    type: 'Juice Shop',
    category: ['Juice', ],
    distance: 2.1,
    rating: 4.5,
    isOpen: true,
    phone: '+91 98420 22110',
    address: 'erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/Erode+Farm+to+Juice/@11.3575994,77.6638933,14z/data=!4m10!1m2!2m1!1sjuice+shops+in+erode!3m6!1s0x3ba96f23080af733:0x2d763b55f8d65841!8m2!3d11.3375596!4d77.7081017!15sChRqdWljZSBzaG9wcyBpbiBlcm9kZVoWIhRqdWljZSBzaG9wcyBpbiBlcm9kZZIBCmp1aWNlX3Nob3DgAQA!16s%2Fg%2F11g8c_h11t?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
   {
    id: 13,
    name: 'Golden Sips Cafe',
    type: 'Juice Shop',
    category: ['Juice', ],
    distance: 2.1,
    rating: 4.5,
    isOpen: true,
    phone: '+91 98420 22110',
    address: 'erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/Golden+Sips+Cafe/@11.3575994,77.6638933,14z/data=!4m10!1m2!2m1!1sjuice+shops+in+erode!3m6!1s0x3ba96fcabe3b6393:0x4a9279a182586ba7!8m2!3d11.3417723!4d77.7138217!15sChRqdWljZSBzaG9wcyBpbiBlcm9kZVoWIhRqdWljZSBzaG9wcyBpbiBlcm9kZZIBCmp1aWNlX3Nob3DgAQA!16s%2Fg%2F11tsv8cg45?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
   {
    id: 14,
    name: 'Sri Madhuram Cool Drinks',
    type: 'Juice Shop',
    category: ['Juice', ],
    distance: 2.1,
    rating: 4.5,
    isOpen: true,
    phone: '+91 98420 22110',
    address: 'erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/Sri+Madhuram+Cool+Drinks/@11.3575994,77.6638933,14z/data=!4m10!1m2!2m1!1sjuice+shops+in+erode!3m6!1s0x3ba96f7aa5631ecf:0xdc8372458e34191c!8m2!3d11.3348294!4d77.7066428!15sChRqdWljZSBzaG9wcyBpbiBlcm9kZVoWIhRqdWljZSBzaG9wcyBpbiBlcm9kZZIBCnJlc3RhdXJhbnSaASNDaFpEU1VoTk1HOW5TMFZKUTBGblNVUmxNSEp1VlV4UkVBReABAPoBBAgAECg!16s%2Fg%2F11r3vywhy1?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
   {
    id: 15,
    name: 'The RoseMilk Factory - Erode',
    type: 'Juice Shop',
    category: ['Juice', ],
    distance: 2.1,
    rating: 4.5,
    isOpen: true,
    phone: '+91 98420 22110',
    address: 'erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/The+RoseMilk+Factory+-+Erode/@11.3575994,77.6638933,14z/data=!4m10!1m2!2m1!1sjuice+shops+in+erode!3m6!1s0x3ba96fbe99b6e1ed:0xb844c6b5339a9fb7!8m2!3d11.3411736!4d77.7167736!15sChRqdWljZSBzaG9wcyBpbiBlcm9kZVoWIhRqdWljZSBzaG9wcyBpbiBlcm9kZZIBCmp1aWNlX3Nob3DgAQA!16s%2Fg%2F11l2v37655?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
   {
    id: 16,
    name: 'Fresh Juice Corner',
    type: 'Juice Shop',
    category: ['Juice', ],
    distance: 2.1,
    rating: 4.5,
    isOpen: true,
    phone: '+91 98420 22110',
    address: 'erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/Fresh+Juice+Corner/@11.3459022,77.6825279,14z/data=!4m10!1m2!2m1!1sjuice+shops+in+erode!3m6!1s0x3ba96f39d9665253:0xd47d792545177ee9!8m2!3d11.3459022!4d77.7185768!15sChRqdWljZSBzaG9wcyBpbiBlcm9kZVoWIhRqdWljZSBzaG9wcyBpbiBlcm9kZZIBCmp1aWNlX3Nob3DgAQA!16s%2Fg%2F11dxc77l1d?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
   {
    id: 17,
    name: 'Maruthi Juice shop',
    type: 'Juice Shop',
    category: ['Juice', ],
    distance: 2.1,
    rating: 4.5,
    isOpen: true,
    phone: '+91 98420 22110',
    address: 'erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/Maruthi+Juice+shop/@11.3459022,77.6825279,14z/data=!4m10!1m2!2m1!1sjuice+shops+in+erode!3m6!1s0x3ba96f66d296da39:0xdb122f02c69cb35e!8m2!3d11.3451417!4d77.7305427!15sChRqdWljZSBzaG9wcyBpbiBlcm9kZVoWIhRqdWljZSBzaG9wcyBpbiBlcm9kZZIBCmp1aWNlX3Nob3DgAQA!16s%2Fg%2F11g_zxmv6m?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
   {
    id: 18,
    name: 'KING FRUITS',
    type: 'Wholesaler',
    category: ['Fresh Produce', 'Powder', 'Juice'],
    distance: 5.1,
    rating: 4.3,
    isOpen: true,
    phone: '+91 93221 11009',
    address: 'Salem, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/KING+FRUITS/@11.3460677,77.6825279,14z/data=!4m10!1m2!2m1!1swholesaler+fruits+in+erode!3m6!1s0x3ba96f006d8f951d:0x950054d1f9f085d!8m2!3d11.3502287!4d77.7182451!15sChp3aG9sZXNhbGVyIGZydWl0cyBpbiBlcm9kZVocIhp3aG9sZXNhbGVyIGZydWl0cyBpbiBlcm9kZZIBEWZydWl0c193aG9sZXNhbGVymgFEQ2k5RFFVbFJRVU52WkVOb2RIbGpSamx2VDJ0S1dGWkdRa3BUYWxKeVRtc3hZV1JWU25KTmJsWk9aVWR3VUUwd1JSQULgAQD6AQQIABAM!16s%2Fg%2F11yzm490gz?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
   {
    id: 19,
    name: 'NSR FRUITS ERODE',
    type: 'Wholesaler',
    category: ['Fresh Produce', 'Powder', 'Juice'],
    distance: 5.1,
    rating: 4.3,
    isOpen: true,
    phone: '+91 93221 11009',
    address: 'Salem, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/NSR+FRUITS+ERODE/@11.3460677,77.6825279,14z/data=!4m10!1m2!2m1!1swholesaler+fruits+in+erode!3m6!1s0x3ba96f6bd5aaa661:0x14626e7c7e81b1d6!8m2!3d11.3510033!4d77.7185805!15sChp3aG9sZXNhbGVyIGZydWl0cyBpbiBlcm9kZZIBEWZydWl0c193aG9sZXNhbGVy4AEA!16s%2Fg%2F11yq1ln7s5?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
   {
    id: 20,
    name: 'KMS Fruits',
    type: 'Wholesaler',
    category: ['Fresh Produce', 'Powder', 'Juice'],
    distance: 5.1,
    rating: 4.3,
    isOpen: true,
    phone: '+91 93221 11009',
    address: 'Salem, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/KMS+Fruits/@11.3460677,77.6825279,14z/data=!4m10!1m2!2m1!1swholesaler+fruits+in+erode!3m6!1s0x3ba96f6a1c9ec9bf:0x3da0268d3ca642a7!8m2!3d11.3506673!4d77.7178283!15sChp3aG9sZXNhbGVyIGZydWl0cyBpbiBlcm9kZVocIhp3aG9sZXNhbGVyIGZydWl0cyBpbiBlcm9kZZIBEWZydWl0c193aG9sZXNhbGVy4AEA!16s%2Fg%2F11qq3pfhy9?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
   {
    id: 21,
    name: 'SPR Vegetables and Fruits',
    type: 'Wholesaler',
    category: ['Fresh Produce', 'Powder', 'Juice'],
    distance: 5.1,
    rating: 4.3,
    isOpen: true,
    phone: '+91 93221 11009',
    address: 'Salem, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/SPR+Vegetables+and+Fruits/@11.3460677,77.6825279,14z/data=!4m10!1m2!2m1!1swholesaler+fruits+in+erode!3m6!1s0x3ba96f2e23aa02b9:0x3cef3448bd0eaaba!8m2!3d11.347065!4d77.7208406!15sChp3aG9sZXNhbGVyIGZydWl0cyBpbiBlcm9kZVocIhp3aG9sZXNhbGVyIGZydWl0cyBpbiBlcm9kZZIBHmZydWl0X2FuZF92ZWdldGFibGVfd2hvbGVzYWxlcpoBRENpOURRVWxSUVVOdlpFTm9kSGxqUmpsdlQydFNWbFpWVGpKWFIwa3pXV3h3WVdOWVVUVlBWVFZTVTJ4Q05FMVhZeEFC4AEA-gEECAAQMg!16s%2Fg%2F11wn46st3g?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
   {
    id: 22,
    name: 'MMC FRUITS',
    type: 'Wholesaler',
    category: ['Fresh Produce', 'Powder', 'Juice'],
    distance: 5.1,
    rating: 4.3,
    isOpen: true,
    phone: '+91 93221 11009',
    address: 'Salem, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/MMC+FRUITS/@11.3460677,77.6825279,14z/data=!4m10!1m2!2m1!1swholesaler+fruits+in+erode!3m6!1s0x3ba96ff0bda34cbf:0x10259097c1f82b2e!8m2!3d11.349519!4d77.7177434!15sChp3aG9sZXNhbGVyIGZydWl0cyBpbiBlcm9kZZIBEWZydWl0c193aG9sZXNhbGVy4AEA!16s%2Fg%2F11m_gv3wgc?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
  
 {
    id: 4,
    name: 'Sri Devi Stores (Wholesale & Retail Grocery in Erode)',
    type: 'Grocery Store',
    category: ['Pickle'],
    distance: 3.2,
    rating: 4.1,
    isOpen: true,
    phone: '+91 93456 12098',
    address: 'ERODE, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/Sri+Devi+Stores+(Wholesale+%26+Retail+Grocery+in+Erode)/@11.3461504,77.6825278,14z/data=!4m10!1m2!2m1!1sGrocery+Store+in+erode!3m6!1s0x3ba96f12b8fc2055:0x9425874d3f3a9b4!8m2!3d11.3486854!4d77.7177567!15sChZHcm9jZXJ5IFN0b3JlIGluIGVyb2RlWhgiFmdyb2Nlcnkgc3RvcmUgaW4gZXJvZGWSARRpbmRpYW5fZ3JvY2VyeV9zdG9yZeABAA!16s%2Fg%2F11n7cbfn4f?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
  
 {
    id: 4,
    name: 'Sakthi Super Market',
    type: 'Grocery Store',
    category: ['Pickle'],
    distance: 3.2,
    rating: 4.1,
    isOpen: true,
    phone: '+91 93456 12098',
    address: 'ERODE, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/Sakthi+Super+Market/@11.3461504,77.6825278,14z/data=!4m10!1m2!2m1!1sGrocery+Store+in+erode!3m6!1s0x3ba96f3c684d969b:0x9292d6c3e0759d88!8m2!3d11.3389002!4d77.7145369!15sChZHcm9jZXJ5IFN0b3JlIGluIGVyb2RlWhgiFmdyb2Nlcnkgc3RvcmUgaW4gZXJvZGWSAQtzdXBlcm1hcmtldOABAA!16s%2Fg%2F124sz763r?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
  
 {
    id: 4,
    name: 'Erode Central market',
    type: 'Grocery Store',
    category: ['Pickle'],
    distance: 3.2,
    rating: 4.1,
    isOpen: true,
    phone: '+91 93456 12098',
    address: 'ERODE, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/Erode+Central+market/@11.3461504,77.6825278,14z/data=!4m10!1m2!2m1!1sGrocery+Store+in+erode!3m6!1s0x3ba96fd475388655:0xc070dce254a6216c!8m2!3d11.3506324!4d77.7185391!15sChZHcm9jZXJ5IFN0b3JlIGluIGVyb2RlWhgiFmdyb2Nlcnkgc3RvcmUgaW4gZXJvZGWSAQtzdXBlcm1hcmtldJoBRENpOURRVWxSUVVOdlpFTm9kSGxqUmpsdlQyNXdTMUpJY0Zka2FsWlNUMGhvVms1cldsaFJNRVozWTBoQ2FWVlZSUkFC4AEA-gEECAAQPw!16s%2Fg%2F11tskz6dmj?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
  
 {
    id: 4,
    name: 'SRI LAKSHMI STORE',
    type: 'Grocery Store',
    category: ['Pickle'],
    distance: 3.2,
    rating: 4.1,
    isOpen: true,
    phone: '+91 93456 12098',
    address: 'ERODE, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/SRI+LAKSHMI+STORE/@11.3461504,77.6825278,14z/data=!4m10!1m2!2m1!1sGrocery+Store+in+erode!3m6!1s0x3ba96f30a18a013d:0xad6f3d2c45c724e3!8m2!3d11.3459991!4d77.7152932!15sChZHcm9jZXJ5IFN0b3JlIGluIGVyb2RlWhgiFmdyb2Nlcnkgc3RvcmUgaW4gZXJvZGWSAQ1ncm9jZXJ5X3N0b3Jl4AEA!16s%2Fg%2F11sjhg5twt?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
  
 {
    id: 4,
    name: 'City Mart',
    type: 'Grocery Store',
    category: ['Pickle'],
    distance: 3.2,
    rating: 4.1,
    isOpen: true,
    phone: '+91 93456 12098',
    address: 'ERODE, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/City+Mart/@11.3461504,77.6825278,14z/data=!4m10!1m2!2m1!1sGrocery+Store+in+erode!3m6!1s0x3ba96f6d928a3117:0xf2daad6472d5d94!8m2!3d11.3332605!4d77.7148305!15sChZHcm9jZXJ5IFN0b3JlIGluIGVyb2RlWhgiFmdyb2Nlcnkgc3RvcmUgaW4gZXJvZGWSAQtzdXBlcm1hcmtldOABAA!16s%2Fg%2F11gblv02g2?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    id: 4,
    name: 'MUTHU ORGANIC FARM (Muthu Organic Agricultural Products)',
    type: 'Organic Farm',
    category: ['Compost'],
    distance: 4.8,
    rating: 4.7,
    isOpen: true,
    phone: '+91 90000 55443',
    address: 'Karur, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/MUTHU+ORGANIC+FARM+(Muthu+Organic+Agricultural+Products)/@11.3362351,77.6201303,14z/data=!4m10!1m2!2m1!1sOrganic+Farm+in+erode!3m6!1s0x3ba96fb71102c55f:0xce31590d975aabd6!8m2!3d11.3362351!4d77.6561792!15sChVPcmdhbmljIEZhcm0gaW4gZXJvZGVaFyIVb3JnYW5pYyBmYXJtIGluIGVyb2RlkgEMb3JnYW5pY19mYXJtmgEjQ2haRFNVaE5NRzluUzBWSlEwRm5TVU5LTlY4MmJrNW5FQUXgAQD6AQQIABA8!16s%2Fg%2F11kq2lk65b?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    id: 4,
    name: 'KK NATURAL FARMS',
    type: 'Organic Farm',
    category: ['Compost'],
    distance: 4.8,
    rating: 4.7,
    isOpen: true,
    phone: '+91 90000 55443',
    address: 'Karur, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/KK+NATURAL+FARMS/@11.3491413,77.6832157,14z/data=!4m10!1m2!2m1!1sOrganic+Farm+in+erode!3m6!1s0x3ba96f7e1a362901:0x4e94cdc4cb961124!8m2!3d11.3491413!4d77.7192646!15sChVPcmdhbmljIEZhcm0gaW4gZXJvZGWSARRhZ3JpY3VsdHVyYWxfc2VydmljZeABAA!16s%2Fg%2F11q4dm6mtt?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    id: 4,
    name: 'TMM ORGANIC FARM',
    type: 'Organic Farm',
    category: ['Compost'],
    distance: 4.8,
    rating: 4.7,
    isOpen: true,
    phone: '+91 90000 55443',
    address: 'Karur, Tamil Nadu',
    mapLink: 'http://google.com/maps/place/TMM+ORGANIC+FARM/@11.4636933,77.619751,14z/data=!4m10!1m2!2m1!1sOrganic+Farm+in+erode!3m6!1s0x3ba943db82d5e397:0x9b758ead13ef7539!8m2!3d11.4636933!4d77.6557999!15sChVPcmdhbmljIEZhcm0gaW4gZXJvZGVaFyIVb3JnYW5pYyBmYXJtIGluIGVyb2RlkgEMb3JnYW5pY19mYXJtmgEkQ2hkRFNVaE5NRzluUzBWSlEwRm5TVVI0WjFrelluZDNSUkFC4AEA-gEFCPoBEDs!16s%2Fg%2F11ghwp692v?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    id: 4,
    name: 'FX-Organic Farming',
    type: 'Organic Farm',
    category: ['Compost'],
    distance: 4.8,
    rating: 4.7,
    isOpen: true  ,
    phone: '+91 90000 55443',
    address: 'Karur, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/FX-Organic+Farming/@11.5578019,77.6882331,14z/data=!4m10!1m2!2m1!1sOrganic+Farm+in+erode!3m6!1s0x3ba944c070d4eadf:0x2eef277a65909667!8m2!3d11.5578019!4d77.724282!15sChVPcmdhbmljIEZhcm0gaW4gZXJvZGVaFyIVb3JnYW5pYyBmYXJtIGluIGVyb2RlkgEMb3JnYW5pY19mYXJtmgFEQ2k5RFFVbFJRVU52WkVOb2RIbGpSamx2VDJ0T05tSXdNSGxVU0ZwRFVWUmFSRll3VmtSalJWSnZVa1ZrYjFwV1JSQULgAQD6AQQIABAu!16s%2Fg%2F11dxs9p6k9?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    id: 4,
    name: 'Uyir Organic Farmers Market, Palayapalayam',
    type: 'Organic Farm',
    category: ['Compost'],
    distance: 4.8,
    rating: 4.7,
    isOpen: true,
    phone: '+91 90000 55443',
    address: 'Karur, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/Uyir+Organic+Farmers+Market,+Palayapalayam/@11.3308938,77.66082,14z/data=!4m10!1m2!2m1!1sOrganic+Farm+in+erode!3m6!1s0x3ba96f381f4260a9:0x3fcfe74368f63ab8!8m2!3d11.3308938!4d77.6968689!15sChVPcmdhbmljIEZhcm0gaW4gZXJvZGVaFyIVb3JnYW5pYyBmYXJtIGluIGVyb2RlkgENb3JnYW5pY19zdG9yZeABAA!16s%2Fg%2F11llhlztjt?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    id: 4,
    name: 'Ueir Organic Store | Erode',
    type: 'Organic Farm',
    category: ['Compost'],
    distance: 4.8,
    rating: 4.7,
    isOpen: true,
    phone: '+91 90000 55443',
    address: 'Karur, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/Ueir+Organic+Store+%7C+Erode/@11.3308938,77.66082,14z/data=!4m10!1m2!2m1!1sOrganic+Farm+in+erode!3m6!1s0x3ba96f9bc2c6cb4f:0xf49d11de38c9c155!8m2!3d11.3382718!4d77.7132415!15sChVPcmdhbmljIEZhcm0gaW4gZXJvZGVaFyIVb3JnYW5pYyBmYXJtIGluIGVyb2RlkgENb3JnYW5pY19zdG9yZeABAA!16s%2Fg%2F11vylx1sns?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
   {
    id: 5,
    name: 'EKM Cattle farms',
    type: 'Cattle Farm',
    category: ['Cattle Feed', 'Compost'],
    distance: 6.3,
    rating: 4.5,
    isOpen: true,
    phone: '+91 95555 66778',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/EKM+Cattle+farms/@11.3551736,77.5363563,12z/data=!4m10!1m2!2m1!1sCattle+Farm+in+erode!3m6!1s0x3ba96f60bfbb2f35:0xebc3d87f869ff91d!8m2!3d11.3551736!4d77.6805519!15sChRDYXR0bGUgRmFybSBpbiBlcm9kZVoWIhRjYXR0bGUgZmFybSBpbiBlcm9kZZIBBGZhcm2aASRDaGREU1VoTk1HOW5TMFZKUTBGblNVTmtOMHhsVTI1blJSQULgAQD6AQQIABAd!16s%2Fg%2F11vdqhwg5v?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
   {
    id: 5,
    name: 'SIVAGIRI CATTLE FARM',
    type: 'Cattle Farm',
    category: ['Cattle Feed', 'Compost'],
    distance: 6.3,
    rating: 4.5,
    isOpen: true,
    phone: '+91 95555 66778',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/SIVAGIRI+CATTLE+FARM/@11.101014,77.6381002,12z/data=!4m10!1m2!2m1!1sCattle+Farm+in+erode!3m6!1s0x3ba97943c9bedac5:0x28805f1ab563747!8m2!3d11.101014!4d77.7822958!15sChRDYXR0bGUgRmFybSBpbiBlcm9kZVoWIhRjYXR0bGUgZmFybSBpbiBlcm9kZZIBC2NhdHRsZV9mYXJtmgFEQ2k5RFFVbFJRVU52WkVOb2RIbGpSamx2VDJwa01GcEVVblppTTJoV1UxWndhRTVHYUhWbGExWnFWVzVLTUU1WFl4QULgAQD6AQQIABA6!16s%2Fg%2F11hfwjbx01?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
   {
    id: 5,
    name: 'COW MARKET ERODE MANAGEMENT',
    type: 'Cattle Farm',
    category: ['Cattle Feed', 'Compost'],
    distance: 6.3,
    rating: 4.5,
    isOpen: true,
    phone: '+91 95555 66778',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/COW+MARKET+ERODE+MANAGEMENT/@11.3592917,77.5947777,12z/data=!4m10!1m2!2m1!1sCattle+Farm+in+erode!3m6!1s0x3ba969077b3c3093:0x139224ccd745476f!8m2!3d11.3592917!4d77.7389733!15sChRDYXR0bGUgRmFybSBpbiBlcm9kZVoWIhRjYXR0bGUgZmFybSBpbiBlcm9kZZIBDWNhdHRsZV9tYXJrZXSaASRDaGREU1VoTk1HOW5TMFZKUTBGblNVTjJiRFJ5WkdsblJSQULgAQD6AQQIABAw!16s%2Fg%2F11j9nscqwm?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
   {
    id: 5,
    name: 'Sai Cattle Farms Erode',
    type: 'Cattle Farm',
    category: ['Cattle Feed', 'Compost'],
    distance: 6.3,
    rating: 4.5,
    isOpen: true,
    phone: '+91 95555 66778',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/Sai+Cattle+Farms+Erode/@11.3032887,77.5154791,12z/data=!4m10!1m2!2m1!1sCattle+Farm+in+erode!3m6!1s0x3ba96ff4b1872099:0xd4412cdd4d18d7e7!8m2!3d11.3032887!4d77.6596747!15sChRDYXR0bGUgRmFybSBpbiBlcm9kZZIBBGZhcm3gAQA!16s%2Fg%2F11ghrp4s_n?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
   {
    id: 5,
    name: 'Kish goat farm',
    type: 'Cattle Farm',
    category: ['Cattle Feed', 'Compost'],
    distance: 6.3,
    rating: 4.5,
    isOpen: true,
    phone: '+91 95555 66778',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/Kish+goat+farm/@11.2652778,77.5916988,12z/data=!4m10!1m2!2m1!1sCattle+Farm+in+erode!3m6!1s0x3ba971f793bb1099:0x4e324835457519a7!8m2!3d11.2652778!4d77.7358944!15sChRDYXR0bGUgRmFybSBpbiBlcm9kZZIBC2NhdHRsZV9mYXJt4AEA!16s%2Fg%2F11rst33v68?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    id: 6,
    name: 'Shri Agarwaal Sweets',
    type: 'Snack Shop',
    category: ['Chips & Dried'],
    distance: 2.7,
    rating: 4.0,
    isOpen: true,
    phone: '+91 97876 54321',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/Shri+Agarwaal+Sweets/@11.3408182,77.6924184,14z/data=!3m1!5s0x3ba96f3f47085567:0x28703d35916c4d82!4m10!1m2!2m1!1sSnack+Shop+in+erode!3m6!1s0x3ba96f40a79afc89:0xb9d9be11c6da52a4!8m2!3d11.3394745!4d77.7209916!15sChNTbmFjayBTaG9wIGluIGVyb2RlWhUiE3NuYWNrIHNob3AgaW4gZXJvZGWSAQtjYW5keV9zdG9yZZoBJENoZERTVWhOTUc5blMwVkpRMEZuU1VScWExOXhkMnBuUlJBQuABAPoBBAgAECw!16s%2Fg%2F1tdz7vpj?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    id: 6,
    name: 'VENKAT THANJAI SNACKS & SWEETS',
    type: 'Snack Shop',
    category: ['Chips & Dried'],
    distance: 2.7,
    rating: 4.0,
    isOpen: true,
    phone: '+91 97876 54321',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/VENKAT+THANJAI+SNACKS+%26+SWEETS/@11.3408182,77.6924184,14z/data=!4m10!1m2!2m1!1sSnack+Shop+in+erode!3m6!1s0x3ba96f39af72112b:0x90c76e64c0f9215!8m2!3d11.3435621!4d77.7188121!15sChNTbmFjayBTaG9wIGluIGVyb2RlWhUiE3NuYWNrIHNob3AgaW4gZXJvZGWSAQZiYWtlcnngAQA!16s%2Fg%2F11g6nj3c24?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    id: 6,
    name: 'SRM Sweets & Cakes - Municipal Colony',
    type: 'Snack Shop',
    category: ['Chips & Dried'],
    distance: 2.7,
    rating: 4.0,
    isOpen: true,
    phone: '+91 97876 54321',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/SRM+Sweets+%26+Cakes+-+Municipal+Colony/@11.3408182,77.6924184,14z/data=!4m10!1m2!2m1!1sSnack+Shop+in+erode!3m6!1s0x3ba96f3a1666f6e9:0x1c07c5b2ca8420d5!8m2!3d11.3444583!4d77.715652!15sChNTbmFjayBTaG9wIGluIGVyb2RlWhUiE3NuYWNrIHNob3AgaW4gZXJvZGWSAQljYWtlX3Nob3CaASRDaGREU1VoTk1HOW5TMFZKUTBGblRVTlpOVXRtTW5wblJSQULgAQD6AQQIQRA-!16s%2Fg%2F1tg_vjbx?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    id: 6,
    name: 'Sengunthar Sweets And Snacks',
    type: 'Snack Shop',
    category: ['Chips & Dried'],
    distance: 2.7,
    rating: 4.0,
    isOpen: true,
    phone: '+91 97876 54321',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/Sengunthar+Sweets+And+Snacks/@11.3408182,77.6924184,14z/data=!4m10!1m2!2m1!1sSnack+Shop+in+erode!3m6!1s0x3ba96f672930b519:0x6b702345953d1a8d!8m2!3d11.3495963!4d77.7151809!15sChNTbmFjayBTaG9wIGluIGVyb2RlWhUiE3NuYWNrIHNob3AgaW4gZXJvZGWSAQtjYW5keV9zdG9yZeABAA!16s%2Fg%2F11kb0wd_ys?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    id: 6,
    name: 'AVES ELANGO SNACKS & SWEETS',
    type: 'Snack Shop',
    category: ['Chips & Dried'],
    distance: 2.7,
    rating: 4.0,
    isOpen: true,
    phone: '+91 97876 54321',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/AVES+ELANGO+SNACKS+%26+SWEETS/@11.3394915,77.6596359,14z/data=!4m10!1m2!2m1!1sSnack+Shop+in+erode!3m6!1s0x3ba96fa0fd7d95f7:0x7fe236c2ecb9d815!8m2!3d11.3394915!4d77.6956848!15sChNTbmFjayBTaG9wIGluIGVyb2RlWhUiE3NuYWNrIHNob3AgaW4gZXJvZGWSAQtjYW5keV9zdG9yZZoBJENoZERTVWhOTUc5blMwVlBiVWx1UzE5cU1YWnhjbTlSUlJBQuABAPoBBAgAEB4!16s%2Fg%2F11hkpdzy5c?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },
  {
    id: 6,
    name: 'SNACK TIME',
    type: 'Snack Shop',
    category: ['Chips & Dried'],
    distance: 2.7,
    rating: 4.0,
    isOpen: true,
    phone: '+91 97876 54321',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/place/SNACK+TIME/@11.3394915,77.6596359,14z/data=!4m10!1m2!2m1!1sSnack+Shop+in+erode!3m6!1s0x3ba96f756c89847f:0x82b386c4611b19b8!8m2!3d11.338611!4d77.7084119!15sChNTbmFjayBTaG9wIGluIGVyb2RlWhUiE3NuYWNrIHNob3AgaW4gZXJvZGWSAQtjb2ZmZWVfc2hvcOABAA!16s%2Fg%2F11y1xr9qyh?entry=ttu&g_ep=EgoyMDI2MDUwNi4wIKXMDSoASAFQAw%3D%3D',
  },


















































































































































































































































































































































































































































  {
    id: 4,
    name: 'Green Root Organic Farm',
    type: 'Organic Farm',
    category: ['Compost'],
    distance: 4.8,
    rating: 4.7,
    isOpen: true,
    phone: '+91 90000 55443',
    address: 'Karur, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Green+Root+Organic+Farm+Karur+Tamil+Nadu',
  },
  {
    id: 5,
    name: 'Sai Cattle Farms',
    type: 'Cattle Farm',
    category: ['Cattle Feed', 'Compost'],
    distance: 6.3,
    rating: 4.5,
    isOpen: true,
    phone: '+91 95555 66778',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Sai+Cattle+Farms+Erode+Tamil+Nadu',
  },
  {
    id: 6,
    name: 'Snackers Republic',
    type: 'Snack Shop',
    category: ['Chips & Dried'],
    distance: 2.7,
    rating: 4.0,
    isOpen: true,
    phone: '+91 97876 54321',
    address: 'Erode, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Snackers+Republic+Erode+Tamil+Nadu',
  },
  {
    id: 7,
    name: 'Metro Bulk Foods',
    type: 'Wholesaler',
    category: ['Fresh Produce', 'Powder', 'Juice'],
    distance: 5.1,
    rating: 4.3,
    isOpen: true,
    phone: '+91 93221 11009',
    address: 'Salem, Tamil Nadu',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Metro+Bulk+Foods+Salem+Tamil+Nadu',
  },
];

const categoryFilters: Record<string, string[]> = {
  'Fresh Produce': ['Supermarket', 'Grocery Store', 'Wholesaler'],
  Juice: ['Juice Shop', 'Wholesaler'],
  Pickle: ['Grocery Store', 'Supermarket'],
  Powder: ['Wholesaler'],
  Compost: ['Organic Farm'],
  'Cattle Feed': ['Cattle Farm'],
  'Chips & Dried': ['Snack Shop', 'Supermarket'],
};

function buildFallbackStrategy(product: string, location: string, count: number) {
  return `Best buyers to target first:
Start with the nearest ${product.toLowerCase()} buyers in ${location}.
Prioritize open businesses with ratings above 4.0.

Suggested pricing approach:
Quote a small discount against local fresh-market INR rates for quick closure.
Offer better rates for repeat or bulk pickup.

Outreach tip:
Call first, then send quantity, condition, and pickup timing on WhatsApp.

Logistics advice:
Sort the lot before pickup and keep packaging ready for fast loading.
Mention that ${count} relevant buyers are currently visible in your search.`;
}

export default function SellPage() {
  const isMobile = useMediaQuery('(max-width:900px)');
  const {
    analysisResult,
    selectedProduct,
    setSelectedProduct,
    userLocation,
    setUserLocation,
    showSnackbar,
  } = useAppContext();

  const [selectedBuyerType, setSelectedBuyerType] = useState('');
  const [activeFilter, setActiveFilter] = useState('Highest Rated');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [strategy, setStrategy] = useState('');
  const [strategyLoading, setStrategyLoading] = useState(false);
  const [detectingLocation, setDetectingLocation] = useState(false);

  useEffect(() => {
    setSelectedBuyerType('');
  }, [selectedProduct]);

  const buyerTypes = categoryFilters[selectedProduct] ?? [];

  const filteredByProduct = useMemo(
    () => sampleBuyers.filter((buyer) => buyer.category.includes(selectedProduct)),
    [selectedProduct],
  );

  const filteredByType = useMemo(() => {
    if (!selectedBuyerType) {
      return filteredByProduct;
    }

    return filteredByProduct.filter((buyer) => buyer.type === selectedBuyerType);
  }, [filteredByProduct, selectedBuyerType]);

  const buyers = useMemo(() => {
    let items = [...filteredByType];

    if (activeFilter === 'Open Now') {
      items = items.filter((buyer) => buyer.isOpen);
    } else if (activeFilter === 'Bulk Buyers') {
      items = items.filter((buyer) => buyer.type === 'Wholesaler');
    } else if (activeFilter === 'Saved') {
      items = items.filter((buyer) => savedIds.includes(buyer.id));
    } else {
      items = items.sort((left, right) => right.rating - left.rating || left.distance - right.distance);
    }

    return items;
  }, [activeFilter, filteredByType, savedIds]);

  const detectLocation = () => {
    if (!navigator.geolocation) {
      showSnackbar('warning', 'Location detection is not supported on this device.');
      return;
    }

    setDetectingLocation(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setUserLocation({
          lat: coords.latitude,
          lng: coords.longitude,
          label: 'Current Location',
        });
        setDetectingLocation(false);
        showSnackbar('success', 'Location detected successfully using your device.');
      },
      () => {
        setDetectingLocation(false);
        showSnackbar('warning', 'We could not detect your current location. Please allow location access and try again.');
      },
    );
  };

  const toggleSaved = (id: number) => {
    setSavedIds((previous) => (previous.includes(id) ? previous.filter((value) => value !== id) : [...previous, id]));
  };

  const generateStrategy = async () => {
    if (!userLocation) {
      showSnackbar('warning', 'Set your location first to get AI buyer advice.');
      return;
    }

    setStrategyLoading(true);

    try {
      try {
        const response = await requestOpenRouter(
          'You are FoodSave AI, a buyer-discovery and sales strategy expert for Indian farmers and food vendors. Respond with short plain text advice.',
          `Product: ${selectedProduct}
Location: ${userLocation.label}
Visible buyers: ${buyers.length}
Selected category: ${selectedBuyerType || 'All visible buyer types'}
Active filter: ${activeFilter}

Give me a short strategy to sell this product to nearby buyers.`,
        );
        setStrategy(response);
      } catch {
        setStrategy(buildFallbackStrategy(selectedProduct, userLocation.label, buyers.length));
      }

      showSnackbar('success', 'Buyer strategy ready.');
    } catch {
      setStrategy(buildFallbackStrategy(selectedProduct, userLocation.label, buyers.length));
      showSnackbar('warning', 'Using offline buyer strategy.');
    } finally {
      setStrategyLoading(false);
    }
  };

  return (
    <Box sx={{ px: { xs: 2, md: 4 }, py: 4 }}>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1B4332 0%, #2D6A4F 100%)',
          p: { xs: 3, md: 4 },
          borderRadius: 4,
          mb: 4,
        }}
      >
        {analysisResult && (
          <Chip label={`From your analysis: ${selectedProduct}`} sx={{ bgcolor: '#52B788', color: '#FFFFFF', mb: 2 }} />
        )}
        <Typography variant="h3" sx={{ color: '#D8F3DC', mb: 1 }}>
          Find Buyers Near You
        </Typography>
        <Typography variant="body2" sx={{ color: '#74C69D' }}>
          Match your recovered food products with nearby Indian buyers.
        </Typography>
      </Box>

      {isMobile ? (
        <Tabs
          value={selectedProduct}
          onChange={(_, value) => setSelectedProduct(value)}
          variant="scrollable"
          sx={{
            mb: 3,
            bgcolor: '#EDF7EE',
            borderRadius: 3,
            px: 1,
            '& .MuiTab-root': { opacity: 1, color: '#2D6A4F' },
            '& .Mui-selected': { color: '#1B4332' },
          }}
        >
          {products.map((product) => (
            <Tab key={product} label={product} value={product} />
          ))}
        </Tabs>
      ) : (
        <Box sx={{ mb: 3 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Product Type
          </Typography>
          <ToggleButtonGroup
            exclusive
            value={selectedProduct}
            onChange={(_, value: string | null) => {
              if (value) {
                setSelectedProduct(value);
              }
            }}
            sx={{ flexWrap: 'wrap', gap: 1 }}
          >
            {products.map((product) => (
              <ToggleButton key={product} value={product}>
                {product}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </Box>
      )}

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ xs: 'stretch', sm: 'center' }} sx={{ mb: 3 }}>
        <Button
          variant="contained"
          startIcon={<MyLocationIcon />}
          onClick={detectLocation}
          disabled={detectingLocation}
        >
          {detectingLocation ? 'Detecting...' : 'Detect Location'}
        </Button>
        <Typography variant="body2" color="text.secondary" sx={{ flex: 1 }}>
          Buyer discovery now uses your device location only, so the manual search option has been disabled.
        </Typography>
        {userLocation && (
          <Chip
            icon={<LocationOnIcon />}
            label={userLocation.label}
            onDelete={() => setUserLocation(null)}
            sx={{ bgcolor: '#D8F3DC', color: '#1B4332' }}
          />
        )}
      </Stack>

      <Grid container spacing={2} sx={{ mb: 4 }}>
        {buyerTypes.map((type) => (
          <Grid key={type} item xs={6} md={3}>
            <Card
              sx={{
                p: 2,
                textAlign: 'center',
                cursor: 'pointer',
                bgcolor: selectedBuyerType === type ? '#D8F3DC' : '#FFFFFF',
                border: selectedBuyerType === type ? '2px solid #40916C' : '1px solid #E7E0D8',
              }}
              onClick={() => setSelectedBuyerType(type)}
            >
              <AddShoppingCartIcon sx={{ fontSize: 40, color: '#40916C', mb: 1 }} />
              <Typography variant="body2">{type}</Typography>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mb: 3 }}>
        <Typography variant="body2" color="text.secondary">
          {selectedBuyerType
            ? `Showing only ${selectedBuyerType.toLowerCase()} near ${userLocation?.label || 'your area'}`
            : `Showing all matching buyers near ${userLocation?.label || 'your area'}`}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {buyers.length} buyer{buyers.length === 1 ? '' : 's'} found
        </Typography>
      </Box>

      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2} sx={{ mb: 3 }}>
        <Box sx={{ display: 'flex', gap: 1, overflowX: 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}>
          {['Highest Rated', 'Open Now', 'Bulk Buyers', 'Saved'].map((filter) => (
            <Chip
              key={filter}
              label={filter}
              onClick={() => setActiveFilter(filter)}
              sx={{
                bgcolor: activeFilter === filter ? '#40916C' : '#D8F3DC',
                color: activeFilter === filter ? '#FFFFFF' : '#1B4332',
                flexShrink: 0,
              }}
            />
          ))}
        </Box>
        <ToggleButtonGroup
          exclusive
          value={viewMode}
          onChange={(_, value: 'list' | 'map' | null) => {
            if (value) {
              setViewMode(value);
            }
          }}
        >
          <ToggleButton value="list">List View</ToggleButton>
          <ToggleButton value="map">Map View</ToggleButton>
        </ToggleButtonGroup>
      </Stack>

      <Card sx={{ mb: 3, p: 3 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }}>
          <Box>
            <Typography variant="h5" sx={{ mb: 0.5 }}>AI Buyer Strategy</Typography>
            <Typography variant="body2" color="text.secondary">
              Generate a quick selling plan for {selectedProduct.toLowerCase()} buyers near you.
            </Typography>
          </Box>
          <Button variant="contained" onClick={generateStrategy} disabled={strategyLoading || !userLocation}>
            {strategyLoading ? 'Generating...' : 'Get AI Strategy'}
          </Button>
        </Stack>
        {strategy && (
          <Box sx={{ mt: 2, p: 2, borderRadius: 3, bgcolor: '#F5F0EB', border: '1px solid #E7E0D8', whiteSpace: 'pre-wrap' }}>
            <Typography variant="body2">{strategy}</Typography>
          </Box>
        )}
      </Card>

      {userLocation ? (
        viewMode === 'map' ? (
          <Box sx={{ borderRadius: 4, overflow: 'hidden', mb: 4 }}>
            <Box
              component="iframe"
              title="Nearby buyers map"
              src={`https://www.google.com/maps?q=${userLocation.lat},${userLocation.lng}&z=12&output=embed`}
              sx={{ width: '100%', height: 400, border: 0 }}
            />
          </Box>
        ) : buyers.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 6 }}>
            <AddShoppingCartIcon sx={{ fontSize: 56, color: '#B7E4C7', mb: 2 }} />
            <Typography variant="h5" sx={{ mb: 1 }}>No buyers found nearby</Typography>
            <Typography variant="body2" color="text.secondary">
              Try a different product or buyer type
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={2}>
            {buyers.map((buyer) => {
              const saved = savedIds.includes(buyer.id);

              return (
                <Grid key={`${buyer.id}-${buyer.name}`} item xs={12} md={6}>
                  <Card sx={{ p: 3 }}>
                    <Stack spacing={1.5}>
                      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                        <Box>
                          <Typography variant="h6">{buyer.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {buyer.type}
                          </Typography>
                        </Box>
                        <Chip
                          label={saved ? 'Saved' : 'Save'}
                          onClick={() => toggleSaved(buyer.id)}
                          color={saved ? 'primary' : 'default'}
                        />
                      </Stack>

                      <Stack direction="row" spacing={1} flexWrap="wrap">
                        {buyer.category.map((category) => (
                          <Chip key={category} label={category} size="small" />
                        ))}
                      </Stack>

                      <Stack direction="row" spacing={2} alignItems="center">
                        <Stack direction="row" spacing={0.5} alignItems="center">
                          <AutoAwesomeIcon sx={{ fontSize: 18, color: '#E07B39' }} />
                          <Typography variant="body2">{buyer.rating}</Typography>
                        </Stack>
                        <Chip
                          label={buyer.isOpen ? 'Open' : 'Closed'}
                          color={buyer.isOpen ? 'success' : 'default'}
                          size="small"
                        />
                      </Stack>

                      <Typography variant="body2" color="text.secondary">
                        {buyer.address}
                      </Typography>

                      <Stack direction="row" spacing={1}>
                        <Button
                          variant="contained"
                          startIcon={<LocationOnIcon />}
                          href={buyer.mapLink}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Location
                        </Button>
                      </Stack>
                    </Stack>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        )
      ) : (
        <Box
          sx={{
            bgcolor: '#EDE7DF',
            borderRadius: 4,
            height: 300,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            px: 2,
          }}
        >
          <LocationOnIcon sx={{ fontSize: 48, color: '#78716C', mb: 1 }} />
          <Typography variant="h5">Set a location to sort nearby buyers</Typography>
        </Box>
      )}
    </Box>
  );
}
