import React, { useState, useEffect, useRef, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PrivacyPolicy from './PrivacyPolicy';
import { App as CapApp } from '@capacitor/app';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { PushNotifications } from '@capacitor/push-notifications';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Capacitor } from '@capacitor/core';
import { toPng } from 'html-to-image';
import { Share } from '@capacitor/share';
import { Filesystem, Directory } from '@capacitor/filesystem';
import {
  Search, CheckCircle, Circle, Volume2, VolumeX, Percent, RotateCcw, AlertTriangle, X, Eye, Crown, Users, UserPlus, ChevronLeft, ChevronRight, Check, XCircle, UserMinus, Target, Plus, FileText, Radar, Newspaper, Info, Mail, Lock, List, Filter, ChevronDown, ChevronUp, ShoppingCart, ShoppingBag, Smartphone, Settings, LogOut, History, AtSign, User as UserIcon, Edit3, Save, Tv, Gamepad2, Calendar, Award, Video, Music, Play, Trash2, MessageSquare, Radio, MoreHorizontal, Flag, Zap, Share2, PawPrint
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAuth } from './AuthContext';
import { doc, getDoc, setDoc, updateDoc, collection as firestoreCollection, query, where, getDocs, arrayUnion, arrayRemove, deleteDoc, onSnapshot, addDoc, serverTimestamp, runTransaction, orderBy, limit, increment } from 'firebase/firestore';
import { sendPasswordResetEmail, onAuthStateChanged, deleteUser } from 'firebase/auth';
import { auth, db } from './firebase';

import PetView, { PetAttentionDot, PetReminderSync } from './pet/PetView';
import { isPetEnabledFor } from './pet/petLogic';
import PetClosetShop from './pet/PetClosetShop';
import PetBadgeCard from './pet/PetBadgeCard';
import PetLeaderboard from './pet/PetLeaderboard';
import { statusChips, statusForTab, showDot, cardVariant, emptyListMessage } from './spriteList';
import { TITLES, titleById, STREAK_SHIELD, nextStreak } from './shop';

// --- CHAPTER 7 SEASON 4 IMPORTS ---
import jackrabbitBase from './assets/Jackrabbit Base.webp';
import jackrabbitGold from './assets/Jackrabbit Gold.webp';
import jackrabbitCheatMaster from './assets/Jackrabbit Cheat Master.webp';

import shadowBase from './assets/Shadow Base.webp';
import shadowGold from './assets/Shadow Gold.webp';
import shadowCheatMaster from './assets/Shadow Cheat Master.webp';

import bushBase from './assets/Bush Base.webp';
import bushGold from './assets/Bush Gold.webp';
import bushCheatMaster from './assets/Bush Cheat Master.webp';

import tailsBase from './assets/Tails Base.webp';
import tailsGold from './assets/Tails Gold.webp';
import tailsCheatMaster from './assets/Tails Cheat Master.webp';

import killswitchBase from './assets/Killswitch Base.webp';
import killswitchGold from './assets/Killswitch Gold.webp';
import killswitchCheatMaster from './assets/Killswitch Cheat Master.webp';

import adventureBase from './assets/Adventure Base.webp';
import adventureGold from './assets/Adventure Gold.webp';
import adventureCheatMaster from './assets/Adventure Cheat Master.webp';

import klomboBase from './assets/Klombo Base.webp';
import klomboGold from './assets/Klombo Gold.webp';
import klomboCheatMaster from './assets/Klombo Cheat Master.webp';

import jonesyBase from './assets/Jonesy Base.webp';
import jonesyGold from './assets/Jonesy Gold.webp';
import jonesyCheatMaster from './assets/Jonesy Cheat Master.webp';

import sonicBase from './assets/Sonic Base.webp';
import sonicGold from './assets/Sonic Gold.webp';
import sonicCheatMaster from './assets/Sonic Cheat Master.webp';

import crownBase from './assets/Crown Base.webp';
import crownGold from './assets/Crown Gold.webp';
import crownCheatMaster from './assets/Crown Cheat Master.webp';

import eightBitBase from './assets/8-Bit Base.webp';
import eightBitGold from './assets/8-bit Gold.webp';
import eightBitCheatMaster from './assets/8-Bit Cheat Master.webp';

import stormScoutBase from './assets/Storm Scount Base.webp';
import stormScoutGold from './assets/Storm Scout Gold.webp';
import stormScoutCheatMaster from './assets/Storm Scout Cheat Master.webp';

// --- NEW SPRITES & LOOT HACKER IMPORTS ---
import jackrabbitLootHacker from './assets/Jackrabbit Hacker.webp';
import shadowLootHacker from './assets/Shadow Loot Hacker.webp';
import bushLootHacker from './assets/Bush Loot Hacker.webp';
import tailsLootHacker from './assets/Tails Loot Hacker.webp';
import killswitchLootHacker from './assets/Killswitch Loot Hacker.webp';
import adventureLootHacker from './assets/Adventure Loot Hacker.webp';
import klomboLootHacker from './assets/Klombo Loot Hacker.webp';
import jonesyLootHacker from './assets/Jonesy Loot Hacker.webp';
import sonicLootHacker from './assets/Sonic Loot Hacker.webp';
import crownLootHacker from './assets/Crown Loot Hacker.webp';
import eightBitLootHacker from './assets/8-Bit Loot Hacker.webp';
import stormScoutLootHacker from './assets/Storm Scout Loot Hacker.webp';

import xrayBase from './assets/X-Ray Base.webp';
import xrayGold from './assets/X-Ray Gold.webp';
import xrayCheatMaster from './assets/X-Ray Cheat Master.webp';
import xrayLootHacker from './assets/X-Ray Loot Hacker.webp';

import overshieldBase from './assets/Overshield Base.webp';
import overshieldGold from './assets/Overshield Gold.webp';
import overshieldCheatMaster from './assets/Overshield Cheat Master.webp';
import overshieldLootHacker from './assets/Overshield Loot Hacker.webp';

import megaManBase from './assets/Mega Man Base.webp';

import onigiriBase from './assets/Onigiri Base.webp';
import onigiriGold from './assets/Onigiri Gold.webp';
import onigiriCheatMaster from './assets/Onigiri Cheat Master.webp';
import onigiriLootHacker from './assets/Onigiri Loot Hacker.webp';

// --- BOUNTY HUNTER IMPORTS (EXISTING C7S4 SPRITES) ---
import jackrabbitBountyHunter from './assets/Jackrabbit Bounty Hunter.webp';
import shadowBountyHunter from './assets/Shadow Bounty Hunter.webp';
import bushBountyHunter from './assets/Bush Bounty Hunter.webp';
import tailsBountyHunter from './assets/Tails Bounty Hunter.webp';
import killswitchBountyHunter from './assets/Killswitch Bounty Hunter.webp';
import adventureBountyHunter from './assets/Adventure Bounty Hunter.webp';
import klomboBountyHunter from './assets/Klombo Bounty Hunter.webp';
import jonesyBountyHunter from './assets/Jonsey Bounty Hunter.webp'; // Deliberate spelling to match your file
import sonicBountyHunter from './assets/Sonic Bounty Hunter.webp';
import crownBountyHunter from './assets/Crown Bounty Hunter.webp';
import eightBitBountyHunter from './assets/8-Bit Bounty Hunter.webp';
import stormScoutBountyHunter from './assets/Storm Scout Bounty Hunter.webp';
import xrayBountyHunter from './assets/X-Ray Bounty Hunter.webp';
import overshieldBountyHunter from './assets/Overshield Bounty Hunter.webp';
import onigiriBountyHunter from './assets/Onigiri Bounty Hunter.webp';

// --- NEW C7S4 SPRITES (WAVE 2) IMPORTS ---
import blinkyBase from './assets/Blinky Base.webp';
import blinkyGold from './assets/Blinky Gold.webp';
import blinkyCheatMaster from './assets/Blinky Cheat Master.webp';
import blinkyLootHacker from './assets/Blinky Loot Hacker.webp';
import blinkyBountyHunter from './assets/Blinky Bounty Hunter.webp';

import birthdayBase from './assets/Birthday Base.webp';
import birthdayGold from './assets/Birthday Gold.webp';
import birthdayCheatMaster from './assets/Birthday Cheat Master.webp';
import birthdayLootHacker from './assets/Birthday Loot Hacker.webp';
import birthdayBountyHunter from './assets/Birthday Bounty Hunter.webp';

import crashBandicootBase from './assets/Crash Bandicoot Base.webp';
import crashBandicootGold from './assets/Crash Bandicoot Gold.webp';
import crashBandicootCheatMaster from './assets/Crash Bandicoot Cheat Master.webp';
import crashBandicootLootHacker from './assets/Crash Bandicoot Loot Hacker.webp';
import crashBandicootBountyHunter from './assets/Crash Bandicoot Bounty Hunter.webp';

import pondBase from './assets/Pond Base.webp';
import pondGold from './assets/Pond Gold.webp';
import pondCheatMaster from './assets/Pond Cheat Master.webp';
import pondLootHacker from './assets/Pond Loot Hacker.webp';
import pondBountyHunter from './assets/Pond Bounty Hunter.webp';

import morganaBase from './assets/Morgana Base.webp';
import morganaGold from './assets/Morgana Gold.webp';
import morganaCheatMaster from './assets/Morgana Cheat Master.webp';
import morganaLootHacker from './assets/Morgana Loot Hacker.webp';
import morganaBountyHunter from './assets/Morgana Bounty Hunter.webp';

// --- NEW C7S4 SPRITES (WAVE 3) IMPORTS ---
import spookyBase from './assets/Spooky Base.webp';
import spookyGold from './assets/Spooky Gold.webp';
import spookyCheatMaster from './assets/Spooky Cheat Master.webp';
import spookyLootHacker from './assets/Spooky Loot Hacker.webp';
import spookyBountyHunter from './assets/Spooky Bounty Hunter.webp';

import vampireBase from './assets/Vampire Base.webp';
import vampireGold from './assets/Vampire Gold.webp';
import vampireCheatMaster from './assets/Vampire Cheat Master.webp';
import vampireLootHacker from './assets/Vampire Loot Hacker.webp';
import vampireBountyHunter from './assets/Vampire Bounty Hunter.webp';

import deerBase from './assets/Deer Base.webp';
import deerGold from './assets/Deer Gold.webp';
import deerCheatMaster from './assets/Deer Cheat Master.webp';
import deerLootHacker from './assets/Deer Loot Hacker.webp';
import deerBountyHunter from './assets/Deer Bounty Hunter.webp';

import dumpsterBase from './assets/Dumpster Base.webp';
import dumpsterGold from './assets/Dumster Gold.webp';
import dumpsterCheatMaster from './assets/Dumster Cheat Master.webp';
import dumpsterLootHacker from './assets/Dumster Loot Hacker.webp';
import dumpsterBountyHunter from './assets/Dumster Bounty Hunter.webp';

// --- TRICK OR TREAT VARIANTS IMPORTS ---
import trtJackrabbit from './assets/TrT Jackrabbit.webp';
import trtShadow from './assets/TrT Shadow.webp';
import trtBush from './assets/TrT Bush.webp';
import trtTails from './assets/TrT Tails.webp';
import trtKillswitch from './assets/TrT Killswitch.webp';
import trtAdventure from './assets/TrT Adventure.webp';
import trtKlombo from './assets/TrT Klombo.webp';
import trtJonesy from './assets/TrT Jonesy.webp';
import trtSonic from './assets/TrT Sonic.webp';
import trtCrown from './assets/TrT Crown.webp';
import trtEightBit from './assets/TrT 8-Bit.webp';
import trtStormScout from './assets/TrT Storm Scout.webp';
import trtXRay from './assets/TrT X-Ray.webp';
import trtOvershield from './assets/TrT Overshield.webp';
import trtOnigiri from './assets/TrT Onigiri.webp';
import trtBlinky from './assets/TrT Blinky.webp';
import trtBirthday from './assets/TrT Birthday.webp';
import trtCrashBandicoot from './assets/TrT Crash Bandicoot.webp';
import trtPond from './assets/TrT Pond.webp';
import trtMorgana from './assets/TrT Morgana.webp';
import trtSpookyDash from './assets/TrT Spooky Dash.webp';
import trtVampire from './assets/TrT Vampire.webp';
import trtTheDeer from './assets/TrT The Deer.webp';
import trtDumpster from './assets/TrT Dumpster Diver.webp';

// --- EXISTING IMPORTS ---
import ironMouseBase from './assets/Iron Mouse Base.webp';
import peelyBase from './assets/Peely Base.webp';
import peelyGold from './assets/Gold Peely.webp';
import peelyGummy from './assets/Gummy Peely.webp';
import peelyGalaxy from './assets/Galaxy Peely.webp';
import peelyHolofoil from './assets/Holofoil Peely.webp';
import llamaBase from './assets/Llama Base.webp';
import llamaGold from './assets/Gold Llama.webp';
import llamaGummy from './assets/Gummy Llama.webp';
import llamaGalaxy from './assets/Galaxy Llama.webp';
import llamaGem from './assets/Gem Llama.webp';
import zpHolofoil from './assets/Holofoil Zero Point.webp';
import zpCube from './assets/Cube Zero Point.webp';
import waterQuack from './assets/Quack Water.webp';
import earthQuack from './assets/Quack Earth.webp';
import fireQuack from './assets/Quack Fire.webp';
import grimGem from './assets/Gem Grim.webp';
import grimHolofoil from './assets/Holofoil Grim.webp';
import johnWickBase from './assets/John Wick Base.webp';
import zpBase from './assets/Zero Point Base.webp';
import zpGold from './assets/Zero Point Gold.webp';
import zpGummy from './assets/Zero Point Gummy.webp';
import zpGalaxy from './assets/Zero Point Galaxy.webp';
import waterBase from './assets/Water Base.webp';
import waterGold from './assets/Water Gold.webp';
import waterGummy from './assets/Water Gummy.webp';
import waterGalaxy from './assets/Water Galaxy.webp';
import waterHolofoil from './assets/Water Holofoil.webp';
import earthBase from './assets/Earth Base.webp';
import earthGold from './assets/Earth Gold.webp';
import earthGummy from './assets/Earth Gummy.webp';
import earthGalaxy from './assets/Earth Galaxy.webp';
import fireBase from './assets/Fire Base.webp';
import fireGold from './assets/Fire Gold.webp';
import fireGummy from './assets/Fire Gummy.webp';
import fireGalaxy from './assets/Fire Galaxy.webp';
import fireHolofoil from './assets/Fire Holofoil.webp';
import duckBase from './assets/Duck Base.webp';
import duckGold from './assets/Duck Gold.webp';
import duckGummy from './assets/Duck Gummy.webp';
import duckGalaxy from './assets/Duck Galaxy.webp';
import dreamBase from './assets/Dream Base.webp';
import dreamGold from './assets/Dream Gold.webp';
import dreamGummy from './assets/Dream Gummy.webp';
import dreamGalaxy from './assets/Dream Galaxy.webp';
import demonBase from './assets/Demon Base.webp';
import demonGold from './assets/Demon Gold.webp';
import demonGummy from './assets/Demon Gummy.webp';
import demonGalaxy from './assets/Demon Galaxy.webp';
import punkBase from './assets/Punk Base.webp';
import punkGold from './assets/Punk Gold.webp';
import punkGummy from './assets/Punk Gummy.webp';
import punkGalaxy from './assets/Punk Galaxy.webp';
import peanutBase from './assets/Burnt Peanut Base.webp';
import ghostBase from './assets/Ghost Base.webp';
import ghostGold from './assets/Ghost Gold.webp';
import ghostGummy from './assets/Ghost Gummy.webp';
import ghostGalaxy from './assets/Ghost Galaxy.webp';
import ghostHolofoil from './assets/Ghost Holofoil.webp';
import kingBase from './assets/King Base.webp';
import kingGold from './assets/King Gold.webp';
import kingGummy from './assets/King Gummy.webp';
import kingGalaxy from './assets/King Galaxy.webp';
import kingHolofoil from './assets/King Holofoil.webp';
import auraBase from './assets/Aura Base.webp';
import auraGold from './assets/Aura Gold.webp';
import auraGummy from './assets/Aura Gummy.webp';
import auraGalaxy from './assets/Aura Galaxy.webp';
import bossBase from './assets/Boss Base.webp';
import bossGold from './assets/Boss Gold.webp';
import bossGummy from './assets/Boss Gummy.webp';
import bossGalaxy from './assets/Boss Galaxy.webp';
import fishyBase from './assets/Fishy Base.webp';
import fishyGold from './assets/Fishy Gold.webp';
import fishyGummy from './assets/Fishy Gummy.webp';
import fishyGalaxy from './assets/Fishy Galaxy.webp';
import grimBase from './assets/Grim Base.webp';
import grimGold from './assets/Grim Gold.webp';
import grimGummy from './assets/Grim Gummy.webp';
import grimGalaxy from './assets/Grim Galaxy.webp';
import strikerBase from './assets/Striker Base.webp';
import strikerGold from './assets/Striker Gold.webp';
import strikerGummy from './assets/Striker Gummy.webp';
import strikerGalaxy from './assets/Striker Galaxy.webp';
import strikerHolofoil from './assets/Striker Holofoil.webp';
import airBase from './assets/Air base.webp';
import airGold from './assets/Air gold.webp';
import airGummy from './assets/Air gummy.webp';
import airGalaxy from './assets/Air galaxy.webp';
import airHolofoil from './assets/Air holofoil.webp';
import sevenBase from './assets/Seven base.webp';
import sevenGold from './assets/Seven gold.webp';
import sevenGummy from './assets/Seven gummy.webp';
import sevenGalaxy from './assets/Seven galaxy.webp';
import sevenHolofoil from './assets/Seven holofoil.webp';
import batmanBase from './assets/Batman base.webp';
import batmanGold from './assets/Batman gold.webp';
import batmanGummy from './assets/Batman gummy.webp';
import batmanGalaxy from './assets/Batman galaxy.webp';
import batmanHolofoil from './assets/Batman holofoil.webp';
import polloBase from './assets/Pollo Base.webp';
import viniBase from './assets/Vini Jr Base.webp';
import cubeBatman from './assets/Cube Batman.webp';
import cubeEarth from './assets/Cube Earth.webp';
import cubeFire from './assets/Cube Fire.webp';
import cubeDream from './assets/Cube Dream.webp';
import cubePunk from './assets/Cube Punk.webp';
import cubeFishy from './assets/Cube Fishy.webp';
import cubeBoss from './assets/Cube Boss.webp';
import cubeGrim from './assets/Cube Grim.webp';
import gemZeroPoint from './assets/Gem Zero Point.webp';
import gemWater from './assets/Gem Water.webp';
import gemEarth from './assets/Gem Earth.webp';
import gemDuck from './assets/Gem Duck.webp';
import gemDemon from './assets/Gem Demon.webp';
import gemPunk from './assets/Gem Punk.webp';
import gemAura from './assets/Gem Aura.webp';
import quackZeroPoint from './assets/Quack Zero Point.webp';
// --- WAVE 4 SPRITES: Honey, One Wish Willow ---
import honeyBase from './assets/Base Honey.webp';
import honeyGold from './assets/Gold Honey.webp';
import honeyCheatMaster from './assets/Cheatmaster Honey.webp';
import honeyLootHacker from './assets/Loot Hacker Honey.webp';
import honeyBountyHunter from './assets/Bounty Hunter Honey.webp';
import trtHoney from './assets/TrT Honey.webp';
import oneWishWillowBase from './assets/Base One Wish Willow.webp';
import oneWishWillowGold from './assets/Gold One Wish Willow.webp';
import oneWishWillowCheatMaster from './assets/Cheatmaster One Wish Willow.webp';
import oneWishWillowLootHacker from './assets/Loot Hacker One Wish Willow.webp';
import oneWishWillowBountyHunter from './assets/Bounty Hunter One Wish Willow.webp';
import trtOneWishWillow from './assets/TrT One Wish Willow.webp';
// --- QUACK VARIANTS FOR SEASON 4 SPRITES ---
import quackBush from './assets/Quack Bush.webp';
import quackAdventure from './assets/Quack Adventure.webp';
import quackKlombo from './assets/Quack Klombo.webp';
import quackJonesy from './assets/Quack Jonesy.webp';
import quackSpooky from './assets/Quack Spooky.webp';
// --- CHAPTER 7 : MS SPRITES ---
import halfpeeldBase from "./assets/Halfpeel'd Base.webp";
import halfpeeldFortune from "./assets/Halfpeel'd Fortune.webp";
import halfpeeldCursed from "./assets/Halfpeel'd Cursed.webp";
import rePeteBase from "./assets/Re-Pete Base.webp";
import rePeteFortune from "./assets/Re-Pete Fortune.webp";
import rePeteCursed from "./assets/Re-Pete Cursed.webp";
import barryOFishBase from "./assets/Barry O'Fish Base.webp";
import barryOFishFortune from "./assets/Barry O'Fish Fortune.webp";
import barryOFishCursed from "./assets/Barry O'Fish Cursed.webp";
import chesterBase from "./assets/Chester Base.webp";
import chesterFortune from "./assets/Chester Fortune.webp";
import chesterCursed from "./assets/Chester Cursed.webp";
import exmarksBase from "./assets/Exmarks Base.webp";
import exmarksFortune from "./assets/Exmarks Fortune.webp";
import exmarksCursed from "./assets/Exmarks Cursed.webp";
import wayfinderBase from "./assets/Wayfinder Base.webp";
import wayfinderFortune from "./assets/Wayfinder Fortune.webp";
import wayfinderCursed from "./assets/Wayfinder Cursed.webp";
import kelperBase from "./assets/Kelper Base.webp";
import kelperFortune from "./assets/Kelper Fortune.webp";
import kelperCursed from "./assets/Kelper Cursed.webp";
import sweetDreamsBase from "./assets/Sweet Dreams Base.webp";
import lilSquibblyBase from "./assets/Lil' Squibbly Base.webp";
import lilSquibblyFortune from "./assets/Lil' Squibbly Fortune.webp";
import lilSquibblyCursed from "./assets/Lil' Squibbly Cursed.webp";
import lilFlackoBase from "./assets/Lil' Flacko Base.webp";
import lilFlackoFortune from "./assets/Lil' Flacko Fortune.webp";
import lilFlackoCursed from "./assets/Lil' Flacko Cursed.webp";
import lilUziVertJrBase from "./assets/Lil' Uzi Vert Jr Base.webp";
import lilUziVertJrFortune from "./assets/Lil' Uzi Vert Jr Fortune.webp";
import lilUziVertJrCursed from "./assets/Lil' Uzi Vert Jr Cursed.webp";
import plundarrghBase from "./assets/Plundarrgh Base.webp";
import plundarrghFortune from "./assets/Plundarrgh Fortune.webp";
import plundarrghCursed from "./assets/Plundarrgh Cursed.webp";
import transponderSnailBase from "./assets/Transponder Snail Base.webp";

// --- Gold for Ch 7: MS ---
import halfpeeldGold from "./assets/Halfpeel'd Gold.webp";
import rePeteGold from "./assets/Re-Pete Gold.webp";
import barryOFishGold from "./assets/Barry O'Fish Gold.webp";
import chesterGold from "./assets/Chester Gold.webp";
import exmarksGold from "./assets/Exmarks Gold.webp";
import wayfinderGold from "./assets/Wayfinder Gold.webp";
import kelperGold from "./assets/Kelper Gold.webp";
import lilSquibblyGold from "./assets/Lil' Squibbly Gold.webp";
import lilFlackoGold from "./assets/Lil' Flacko Gold.webp";
import lilUziVertJrGold from "./assets/Lil' Uzi Vert Jr Gold.webp";
import plundarrghGold from "./assets/Plundarrgh Gold.webp";
// --- Ch 7: MS wave 2 ---
import squiplashBase from "./assets/Squiplash Base.webp";
import squiplashFortune from "./assets/Squiplash Fortune.webp";
import squiplashCursed from "./assets/Squiplash Cursed.webp";
import squiplashGold from "./assets/Squiplash Gold.webp";
import sirOscarBase from "./assets/Sir Oscar The Second Base.webp";
import sirOscarFortune from "./assets/Sir Oscar The Second Fortune.webp";
import sirOscarCursed from "./assets/Sir Oscar The Second Cursed.webp";
import sirOscarGold from "./assets/Sir Oscar The Second Gold.webp";
import miniMikuBase from "./assets/Mini Miku Base.webp";
import miniMikuFortune from "./assets/Mini Miku Fortune.webp";
import miniMikuCursed from "./assets/Mini Miku Cursed.webp";
import miniMikuGold from "./assets/Mini Miku Gold.webp";
import zeeBase from "./assets/Zee Base.webp";

// --- CHAPTER 8 : SEASON 1 SPRITES ---
import noxBase from "./assets/Nox Base.webp";
import noxInfinite from "./assets/Nox Infinite.webp";
import specksBase from "./assets/Specks Base.webp";
import specksInfinite from "./assets/Specks Infinite.webp";
import stitchupBase from "./assets/Stitchhup Base.webp";
import stitchupInfinite from "./assets/Stitchhup Infinite.webp";
import fixemBase from "./assets/Fixem Base.webp";
import fixemInfinite from "./assets/Fixem Infinite.webp";
import burdieBase from "./assets/Burdie Base.webp";
import burdieInfinite from "./assets/Burdee Infinite.webp";
import durrryBase from "./assets/Durrry Base.webp";
import durrryInfinite from "./assets/Durrry Infinite.webp";
import maddivalBase from "./assets/Maddival Base.webp";
import maddivalInfinite from "./assets/Maddival Infinite.webp";
import cammoBase from "./assets/Cammo Base.webp";
import cammoInfinite from "./assets/Camo Infinite.webp";
import dirkBase from "./assets/Dirk Base.webp";
import dirkInfinite from "./assets/Dirk Infinite.webp";
import finBase from "./assets/Fin Base.webp";
import finInfinite from "./assets/Fin Infinite.webp";
import noxOutOfTime from "./assets/Nox Out of Time.webp";

const variantsList = ['base', 'gold', 'gummy', 'galaxy', 'holofoil', 'cube', 'gem', 'quack', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat', 'fortune', 'cursed', 'infinite', 'outoftime'];
const LOCKED_VARIANTS = {};

const isVariantLocked = (spriteId, variant) => {
  return LOCKED_VARIANTS[spriteId]?.includes(variant) || false;
};

// The owner's account (same id as in firestore.rules). Only it gets the profile's "Admin Override" aura panel.
const ADMIN_UID = 'G7MQ2w1jijYhXEqXk6DiwMAo2AB3';

// --- AURA DICTIONARY CONFIGURATION ---
const AURA_DICTIONARY = {
  'neon_mint': {
    name: 'Neon Mint', tier: 1, isAnimated: false,
    text: 'text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]',
    ring: 'border-2 border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.8)] text-emerald-400',
    profileGlow: 'shadow-[0_0_20px_rgba(16,185,129,0.3)] border-emerald-500/50',
    profileBg: 'bg-emerald-950/20'
  },
  'crimson_glow': {
    name: 'Crimson Glow', tier: 1, isAnimated: false,
    text: 'text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]',
    ring: 'border-2 border-red-500 shadow-[0_0_12px_rgba(239,68,68,0.8)] text-red-500',
    profileGlow: 'shadow-[0_0_20px_rgba(239,68,68,0.3)] border-red-500/50',
    profileBg: 'bg-red-950/20'
  },
  'plasma_pink': {
    name: 'Plasma Pink', tier: 1, isAnimated: false,
    text: 'text-pink-400 drop-shadow-[0_0_8px_rgba(244,114,182,0.8)]',
    ring: 'border-2 border-pink-400 shadow-[0_0_12px_rgba(244,114,182,0.8)] text-pink-400',
    profileGlow: 'shadow-[0_0_20px_rgba(244,114,182,0.3)] border-pink-400/50',
    profileBg: 'bg-pink-950/20'
  },
  'gummy_swirl': {
    name: 'Gummy Swirl', tier: 2, isAnimated: false,
    text: 'text-rose-400 drop-shadow-[0_0_8px_rgba(251,113,133,0.8)]',
    ring: 'border-2 border-rose-400 shadow-[0_0_12px_rgba(251,113,133,0.8)] text-rose-400',
    profileGlow: 'shadow-[0_0_25px_rgba(251,113,133,0.4)] border-rose-400/60',
    profileBg: "bg-[#120c10] bg-[url('data:image/svg+xml,%3Csvg%20width=%22100%22%20height=%22100%22%20viewBox=%220%200%20100%20100%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Crect%20x=%2214%22%20y=%2214%22%20width=%2212%22%20height=%2224%22%20rx=%226%22%20transform=%22rotate(45%2020%2026)%22%20fill=%22%23fb7185%22%20fill-opacity=%220.15%22/%3E%3Crect%20x=%2264%22%20y=%2250%22%20width=%2210%22%20height=%2216%22%20rx=%225%22%20transform=%22rotate(-30%2069%2058)%22%20fill=%22%23fb7185%22%20fill-opacity=%220.1%22/%3E%3C/svg%3E')]"
  },
  'slurp_splash': {
    name: 'Slurp Splash', tier: 2, isAnimated: false,
    text: 'text-cyan-300 drop-shadow-[0_0_8px_rgba(103,232,249,0.8)]',
    ring: 'border-2 border-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.8)] text-cyan-300',
    profileGlow: 'shadow-[0_0_25px_rgba(103,232,249,0.4)] border-cyan-300/60',
    profileBg: "bg-[#0b131a] bg-[url('data:image/svg+xml,%3Csvg%20width=%2280%22%20height=%2280%22%20viewBox=%220%200%2080%2080%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Ccircle%20cx=%2220%22%20cy=%2220%22%20r=%223%22%20fill=%22%2367e8f9%22%20fill-opacity=%220.15%22/%3E%3Ccircle%20cx=%2260%22%20cy=%2250%22%20r=%224%22%20fill=%22%2367e8f9%22%20fill-opacity=%220.1%22/%3E%3Cpath%20d=%22M40%2040c-1.5%200-2.5%201-2.5%202.5S38.5%2045%2040%2045s2.5-1%202.5-2.5S41.5%2040%2040%2040z%22%20fill=%22%2367e8f9%22%20fill-opacity=%220.05%22/%3E%3C/svg%3E')]"
  },
  'cube_corruption': {
    name: 'Cube Corruption', tier: 2, isAnimated: false,
    text: 'text-violet-400 drop-shadow-[0_0_8px_rgba(167,139,250,0.8)]',
    ring: 'border-2 border-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.8)] text-violet-400',
    profileGlow: 'shadow-[0_0_25px_rgba(167,139,250,0.4)] border-violet-400/60',
    profileBg: "bg-[#100b1a] bg-[url('data:image/svg+xml,%3Csvg%20width=%2280%22%20height=%22120%22%20viewBox=%220%200%2080%20120%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%22%23a78bfa%22%20fill-opacity=%220.12%22%20fill-rule=%22evenodd%22%3E%3Cpath%20d=%22M0%2060L40%2040l40%2020-40%2020zM40%2080v40L0%20100V60zM80%2060v40L40%20120V80z%22/%3E%3C/g%3E%3C/svg%3E')]"
  },
  'zero_point_pulse': {
    name: 'Zero Point Pulse', tier: 3, isAnimated: true,
    spinnerClass: 'bg-[conic-gradient(from_0deg,transparent_0%,transparent_30%,rgba(34,211,238,1)_50%,transparent_70%,transparent_100%)]',
    text: 'text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]',
    ring: 'border-2 border-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)] text-cyan-400',
    profileGlow: 'shadow-[0_0_30px_rgba(34,211,238,0.3)] border-cyan-400/50',
    profileBg: 'bg-[#151722]'
  },
  'holofoil': {
    name: 'Holofoil', tier: 3, isAnimated: true,
    spinnerClass: 'bg-[conic-gradient(from_0deg,transparent_0%,#a5b4fc_20%,#67e8f9_40%,#f9a8d4_60%,#a5b4fc_80%,transparent_100%)] opacity-80',
    text: 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-violet-300 to-pink-300 drop-shadow-[0_0_8px_rgba(167,139,250,0.5)]',
    ring: 'border-2 border-violet-300 shadow-[0_0_12px_rgba(103,232,249,0.7)] text-violet-300',
    profileGlow: 'shadow-[0_0_30px_rgba(167,139,250,0.35)] border-violet-300/50',
    profileBg: 'bg-[#151722]'
  },
  'golden_glitch': {
    name: 'Golden Glitch', tier: 3, isAnimated: true,
    spinnerClass: 'bg-[conic-gradient(from_0deg,transparent_0%,transparent_40%,rgba(250,204,21,1)_50%,transparent_60%,transparent_100%)]',
    text: 'text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]',
    ring: 'border-2 border-yellow-400 shadow-[0_0_12px_rgba(250,204,21,0.8)] text-yellow-400',
    profileGlow: 'shadow-[0_0_30px_rgba(250,204,21,0.3)] border-yellow-400/50',
    profileBg: 'bg-[#151722]'
  },
  'frostfall': {
    name: 'Frostfall', tier: 4, isAnimated: true, price: 2500,
    spinnerClass: 'bg-[conic-gradient(from_0deg,transparent_0%,#e0f2fe_15%,#38bdf8_30%,#ef4444_50%,#f8fafc_65%,#22c55e_80%,transparent_100%)] opacity-80',
    text: 'text-transparent bg-clip-text bg-gradient-to-r from-sky-200 via-white to-red-300 drop-shadow-[0_0_8px_rgba(186,230,253,0.8)]',
    ring: 'border-2 border-sky-200 shadow-[0_0_15px_rgba(56,189,248,0.8)] text-sky-200',
    profileGlow: 'shadow-[0_0_30px_rgba(125,211,252,0.5)] border-sky-200/50',
    profileBg: "bg-[#07111c] bg-[url('data:image/svg+xml,%3Csvg%20width=%2270%22%20height=%2270%22%20viewBox=%220%200%2070%2070%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cpath%20d=%22M20%2012V28M12%2020H28M14.4%2014.4L25.6%2025.6M25.6%2014.4L14.4%2025.6%22%20stroke=%22%23e0f2fe%22%20stroke-opacity=%220.18%22%20stroke-width=%221.2%22%20stroke-linecap=%22round%22/%3E%3Cpath%20d=%22M52%2043V53M47%2048H57M48.5%2044.5L55.5%2051.5M55.5%2044.5L48.5%2051.5%22%20stroke=%22%23e0f2fe%22%20stroke-opacity=%220.14%22%20stroke-width=%221.2%22%20stroke-linecap=%22round%22/%3E%3Ccircle%20cx=%2256%22%20cy=%2214%22%20r=%222%22%20fill=%22%23ef4444%22%20fill-opacity=%220.25%22/%3E%3Ccircle%20cx=%2214%22%20cy=%2256%22%20r=%222%22%20fill=%22%2322c55e%22%20fill-opacity=%220.25%22/%3E%3C/svg%3E')]"
  },
  'harvest_feast': {
    name: 'Harvest Feast', tier: 4, isAnimated: true,
    spinnerClass: 'bg-[conic-gradient(from_0deg,transparent_0%,#f59e0b_20%,#b91c1c_40%,#f59e0b_60%,#b45309_80%,transparent_100%)] opacity-80',
    text: 'text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-red-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]',
    ring: 'border-2 border-amber-400 shadow-[0_0_15px_rgba(185,28,28,0.8)] text-amber-400',
    profileGlow: 'shadow-[0_0_30px_rgba(217,119,6,0.5)] border-amber-500/50',
    profileBg: "bg-[#120905] bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cpath%20d=%22M30%208%20C42%2018%2044%2032%2030%2046%20C16%2032%2018%2018%2030%208%20Z%22%20fill=%22%23f59e0b%22%20fill-opacity=%220.09%22/%3E%3Cpath%20d=%22M30%2014%20L30%2050%22%20stroke=%22%23b45309%22%20stroke-opacity=%220.18%22%20stroke-width=%221.5%22/%3E%3Ccircle%20cx=%2250%22%20cy=%2214%22%20r=%222%22%20fill=%22%23b91c1c%22%20fill-opacity=%220.2%22/%3E%3Ccircle%20cx=%2210%22%20cy=%2250%22%20r=%222%22%20fill=%22%23b91c1c%22%20fill-opacity=%220.15%22/%3E%3C/svg%3E')]"
  },
  'spectral_haunt': {
    name: 'Spectral Haunt', tier: 4, isAnimated: true,
    spinnerClass: 'bg-[conic-gradient(from_0deg,transparent_0%,#ea580c_20%,#9333ea_40%,#ea580c_60%,#9333ea_80%,transparent_100%)] opacity-80',
    text: 'text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-500 drop-shadow-[0_0_8px_rgba(249,115,22,0.8)]',
    ring: 'border-2 border-orange-500 shadow-[0_0_15px_rgba(147,51,234,0.8)] text-orange-500',
    profileGlow: 'shadow-[0_0_30px_rgba(147,51,234,0.5)] border-orange-500/50',
    profileBg: "bg-[#0c0510] bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cpath%20d=%22M30%2020%20C30%2010%2040%2010%2040%2020%20C40%2030%2035%2035%2030%2040%20C25%2035%2020%2030%2020%2020%20C20%2010%2030%2010%2030%2020%20Z%22%20fill=%22%239333ea%22%20fill-opacity=%220.08%22/%3E%3Ccircle%20cx=%2227%22%20cy=%2218%22%20r=%221.5%22%20fill=%22%23ea580c%22%20fill-opacity=%220.2%22/%3E%3Ccircle%20cx=%2233%22%20cy=%2218%22%20r=%221.5%22%20fill=%22%23ea580c%22%20fill-opacity=%220.2%22/%3E%3C/svg%3E')]"
  }
};


// Limited auras sell only inside their window (UTC). Once it closes the aura is gone from the shop for everyone; owners keep it
// and equip it from their profile's "Equip Aura" list.
// firestore.rules enforces the same dates, so keep the two in step. Auras not listed here are always on sale.
const AURA_SALE_WINDOWS = {
  spectral_haunt: { from: '2026-10-01T00:00:00Z', until: '2026-11-01T00:00:00Z' },
  harvest_feast: { from: '2026-11-01T00:00:00Z', until: '2026-12-01T00:00:00Z' },
  frostfall: { from: '2026-12-01T00:00:00Z', until: '2027-01-01T00:00:00Z' },
};
const LIMITED_SHOP_LABEL = '❄️ Limited Edition (December)';
const isAuraOnSale = (key, now = Date.now()) => {
  const w = AURA_SALE_WINDOWS[key];
  return !w || (now >= Date.parse(w.from) && now < Date.parse(w.until));
};

const SPRITES_DATABASE = [
  { id: "iron-mouse", name: "Iron Mouse", rarity: "Mythic", season: 'C7S3', images: { base: ironMouseBase }, variants: ['base'], baseAbility: "Regenerate health over time when low. While regenerating, gain Cloak and low gravity! Health regenerated to increases at each Level Up: 60 Health -> 70 Health -> 80 Health -> 90 Health -> 100 Health" },
  { id: "john-wick", name: "John Wick", rarity: "Mythic", season: 'C7S3', images: { base: johnWickBase }, variants: ['base'], baseAbility: "Reveals nearby enemies after you knock or eliminate another player. Sprite level stays exactly as found. Only Sprite usable in Fortnite Reload (Simpsons Reload Mode). Claiming in Reload unlocks it for Battle Royale and other modes." },
  { id: "peely", name: "Peely", rarity: "Legendary", season: 'C7S3', images: { base: peelyBase, gold: peelyGold, gummy: peelyGummy, galaxy: peelyGalaxy, holofoil: peelyHolofoil }, variants: ['base', 'gold', 'gummy', 'galaxy', 'holofoil'], baseAbility: "Emits a ping for players with rare sprites nearby, but marks you on the map. Ping radius increases at each Level Up: 40m -> 50m -> 60m -> 70m -> 80m" },
  { id: "llama", name: "Llama", rarity: "Legendary", season: 'C7S3', images: { base: llamaBase, gold: llamaGold, gummy: llamaGummy, galaxy: llamaGalaxy, gem: llamaGem }, variants: ['base', 'gold', 'gummy', 'galaxy', 'gem'], baseAbility: "Opening ammo boxes has a chance to grant a weapon upgrade. Chance increases at each Level Up: 5% -> 10% -> 15% -> 17% -> 20%" },
  { id: "zero-point", name: "Zero Point", rarity: "Mythic", season: 'C7S3', images: { base: zpBase, gold: zpGold, gummy: zpGummy, galaxy: zpGalaxy, holofoil: zpHolofoil, cube: zpCube, gem: gemZeroPoint, quack: quackZeroPoint }, variants: ['base', 'gold', 'gummy', 'galaxy', 'holofoil', 'cube', 'gem', 'quack'], baseAbility: "Spawn a Shield Bubble Jr. when you use a healing item on yourself (excluding splashes and grenades). Duration at each Level Up: 6s -> 7s -> 8s -> 9s -> 10s." },
  { id: "burnt-peanut", name: "Burnt Peanut", rarity: "Mythic", season: 'C7S3', images: { base: peanutBase, gold: peanutBase, gummy: peanutBase, galaxy: peanutBase }, variants: ['base'], baseAbility: "Goop! When eliminating players, you may find more loot. Sometimes mythic! Chance at each Level Up: 20% -> 30% -> 40% -> 50% -> 60% chance (10% chance to find Mythic at Max Level!)." },
  { id: "batman", name: "Batman", rarity: "Mythic", season: 'C7S3', images: { base: batmanBase, gold: batmanGold, gummy: batmanGummy, galaxy: batmanGalaxy, holofoil: batmanHolofoil, cube: cubeBatman }, variants: ['base', 'gold', 'gummy', 'galaxy', 'holofoil', 'cube'], baseAbility: "Grants the ability to launch in the air and deploy the Bat Cape!" },
  { id: "vini-jr", name: "Vini Jr", rarity: "Mythic", season: 'C7S3', images: { base: viniBase, gold: viniBase, gummy: viniBase, galaxy: viniBase, holofoil: viniBase }, variants: ['base'], baseAbility: "Sprinting for a short time makes your slide destructive. Slidekicking enemies increases rate of fire and reload speed. Increases in power at each Level Up: 40 dmg / 10% fire rate -> 45 dmg / 20% fire rate -> 50 dmg / 30% fire rate -> 55 dmg / 40% fire rate -> 60 dmg / 50% fire rate" },
  { id: "pollo", name: "Pollo", rarity: "Mythic", season: 'C7S3', images: { base: polloBase, gold: polloBase, gummy: polloBase, galaxy: polloBase, holofoil: polloBase }, variants: ['base'], baseAbility: "Upon earning an elimination, slowly replenish shield for you and nearby squad members for a duration. Duration increases at each Level Up: 6 Seconds -> 7 Seconds -> 8 Seconds -> 9 Seconds -> 10 Seconds" },
  { id: "dream", name: "Dream", rarity: "Legendary", season: 'C7S3', images: { base: dreamBase, gold: dreamGold, gummy: dreamGummy, galaxy: dreamGalaxy, cube: cubeDream }, variants: ['base', 'gold', 'gummy', 'galaxy', 'cube'], baseAbility: "Grants a random item at each level, exploding with legendary loot at Max Level. Loot value increases at each Level Up!" },
  { id: "punk", name: "Punk", rarity: "Legendary", season: 'C7S3', images: { base: punkBase, gold: punkGold, gummy: punkGummy, galaxy: punkGalaxy, cube: cubePunk, gem: gemPunk }, variants: ['base', 'gold', 'gummy', 'galaxy', 'cube'], baseAbility: "Does nothing until Level 5, in which it will always grant a buff for unlimited ammo." },
  { id: "boss", name: "Boss", rarity: "Legendary", season: 'C7S3', images: { base: bossBase, gold: bossGold, gummy: bossGummy, galaxy: bossGalaxy, cube: cubeBoss }, variants: ['base', 'gold', 'gummy', 'galaxy', 'cube'], baseAbility: "Grants an increase to your max HP and Shield. Increases at each Level Up: 5 -> 10 -> 15 -> 20 -> 25 HP/Shield." },
  { id: "grim", name: "Grim", rarity: "Mythic", season: 'C7S3', images: { base: grimBase, gold: grimGold, gummy: grimGummy, galaxy: grimGalaxy, holofoil: grimHolofoil, cube: cubeGrim, gem: grimGem }, variants: ['base', 'gold', 'gummy', 'galaxy', 'holofoil', 'cube', 'gem'], baseAbility: "Players who attack you are marked for a duration. Duration at each Level Up: 3s -> 3.5s -> 4s -> 4.5s -> 5s." },
  { id: "seven", name: "Seven", rarity: "Legendary", season: 'C7S3', images: { base: sevenBase, gold: sevenGold, gummy: sevenGummy, galaxy: sevenGalaxy, holofoil: sevenHolofoil }, variants: ['base', 'gold', 'gummy', 'galaxy', 'holofoil'], baseAbility: "Enemy player foot trails are visible in the world for your Squad. Duration increases at each Level Up: 10 Seconds -> 15 Seconds -> 20 Seconds -> 25 Seconds -> 30 Second foot trails." },
  { id: "duck", name: "Duck", rarity: "Epic", season: 'C7S3', images: { base: duckBase, gold: duckGold, gummy: duckGummy, galaxy: duckGalaxy, gem: gemDuck }, variants: ['base', 'gold', 'gummy', 'galaxy', 'gem'], baseAbility: "Emoting or Jamming replenishes shields. Increases in power at each Level Up: 2 -> 3 -> 4 -> 6 -> 8 Shield per tick." },
  { id: "demon", name: "Demon", rarity: "Epic", season: 'C7S3', images: { base: demonBase, gold: demonGold, gummy: demonGummy, galaxy: demonGalaxy, gem: gemDemon }, variants: ['base', 'gold', 'gummy', 'galaxy', 'gem'], baseAbility: "Siphon some health and shields when you eliminate an opponent. Increases in power at each Level Up: 10 -> 15 -> 20 -> 25 -> 30 Healing per elimination." },
  { id: "ghost", name: "Ghost", rarity: "Epic", season: 'C7S3', images: { base: ghostBase, gold: ghostGold, gummy: ghostGummy, galaxy: ghostGalaxy, holofoil: ghostHolofoil }, variants: ['base', 'gold', 'gummy', 'galaxy', 'holofoil'], baseAbility: "Grants cloak for a duration upon reloading. Increases in duration at each Level Up: 3s -> 3.5s -> 4s -> 4.5s -> 5s." },
  { id: "king", name: "King", rarity: "Epic", season: 'C7S3', images: { base: kingBase, gold: kingGold, gummy: kingGummy, galaxy: kingGalaxy, holofoil: kingHolofoil }, variants: ['base', 'gold', 'gummy', 'galaxy', 'holofoil'], baseAbility: "Your Pickaxe deals more damage. Increases in damage at each Level Up: 30 -> 40 -> 60 -> 80 -> 120 bonus damage." },
  { id: "aura", name: "Aura", rarity: "Epic", season: 'C7S3', images: { base: auraBase, gold: auraGold, gummy: auraGummy, galaxy: auraGalaxy, gem: gemAura }, variants: ['base', 'gold', 'gummy', 'galaxy', 'gem'], baseAbility: "Gain a Shock Rock charge when you deal enough damage to enemies! Required damage decreases at each Level Up: 175 -> 150 -> 125 -> 100 -> 75 Damage to trigger." },
  { id: "striker", name: "Striker", rarity: "Epic", season: 'C7S3', images: { base: strikerBase, gold: strikerGold, gummy: strikerGummy, galaxy: strikerGalaxy, holofoil: strikerHolofoil }, variants: ['base', 'gold', 'gummy', 'galaxy', 'holofoil'], baseAbility: "Gain the Overdrive effect when you Mantle, Hurdle, or Wall Scramble. Duration increases at each Level Up: 6s -> 7s -> 8s -> 9s -> 10s of Overdrive." },
  { id: "water", name: "Water", rarity: "Rare", season: 'C7S3', images: { base: waterBase, gold: waterGold, gummy: waterGummy, galaxy: waterGalaxy, holofoil: waterHolofoil, gem: gemWater, quack: waterQuack }, variants: ['base', 'gold', 'gummy', 'galaxy', 'holofoil', 'gem', 'quack'], baseAbility: "Replenish shields while standing in water! Increases in power at each Level Up: 2 -> 3 -> 4 -> 5 -> 6 Shield per tick." },
  { id: "earth", name: "Earth", rarity: "Rare", season: 'C7S3', images: { base: earthBase, gold: earthGold, gummy: earthGummy, galaxy: earthGalaxy, cube: cubeEarth, gem: gemEarth, quack: earthQuack }, variants: ['base', 'gold', 'gummy', 'galaxy', 'cube', 'gem', 'quack'], baseAbility: "You have a chance to find additional rare items when opening chests. Chance increases at each Level Up: 10% -> 12.5% -> 15% -> 17.5% -> 20% chance." },
  { id: "fire", name: "Fire", rarity: "Rare", season: 'C7S3', images: { base: fireBase, gold: fireGold, gummy: fireGummy, galaxy: fireGalaxy, holofoil: fireHolofoil, cube: cubeFire, quack: fireQuack }, variants: ['base', 'gold', 'gummy', 'galaxy', 'holofoil', 'cube', 'quack'], baseAbility: "Creates a fiery burst when you deal enough damage to an enemy! Required damage decreases at each Level Up: 150 -> 125 -> 100 -> 75 -> 50 Damage to trigger." },
  { id: "fishy", name: "Fishy", rarity: "Rare", season: 'C7S3', images: { base: fishyBase, gold: fishyGold, gummy: fishyGummy, galaxy: fishyGalaxy, cube: cubeFishy }, variants: ['base', 'gold', 'gummy', 'galaxy', 'cube'], baseAbility: "Swim speed greatly increased. Taking damage also briefly increases movement speed. Tiers: 25%/10% -> 50%/20% -> 100%/30% -> 150%/40% -> 200%/50% bonuses." },
  { id: "air", name: "Air", rarity: "Rare", season: 'C7S3', images: { base: airBase, gold: airGold, gummy: airGummy, galaxy: airGalaxy, holofoil: airHolofoil }, variants: ['base', 'gold', 'gummy', 'galaxy', 'holofoil'], baseAbility: "Increases sprinting speed and jump height. Also nullifies fall damage. Jump height increased with each Level Up!" },

  // --- NEW SEASON 4 SPRITES ---
  { id: "jackrabbit", name: "Jackrabbit", rarity: "Legendary", season: 'C7S4', images: { base: jackrabbitBase, gold: jackrabbitGold, cheatmaster: jackrabbitCheatMaster, loothacker: jackrabbitLootHacker, bountyhunter: jackrabbitBountyHunter, trickortreat: trtJackrabbit }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Grants the ability to perform another jump while mid-air! Cooldown between jumps decreases with each Level Up!" },
  { id: "shadow", name: "Shadow", rarity: "Epic", season: 'C7S4', images: { base: shadowBase, gold: shadowGold, cheatmaster: shadowCheatMaster, loothacker: shadowLootHacker, bountyhunter: shadowBountyHunter, trickortreat: trtShadow }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Automatically reload unequipped weapons over time. Reloads equipped weapon at max level. Automatic reload gets faster with each Level Up!" },
  { id: "bush", name: "Bush", rarity: "Rare", season: 'C7S4', images: { base: bushBase, gold: bushGold, quack: quackBush, cheatmaster: bushCheatMaster, loothacker: bushLootHacker, bountyhunter: bushBountyHunter, trickortreat: trtBush }, variants: ['base', 'gold', 'quack', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Grants a bush on you after a duration, gain a bush on elimination at max level. Time between bush activating decreases with each Level Up!" },
  { id: "tails", name: "Tails", rarity: "Epic", season: 'C7S4', images: { base: tailsBase, gold: tailsGold, cheatmaster: tailsCheatMaster, loothacker: tailsLootHacker, bountyhunter: tailsBountyHunter, trickortreat: trtTails }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Grants the ability to hover with the Help of Tails! Hover speed increased with each Level Up!" },
  { id: "killswitch", name: "Killswitch", rarity: "Legendary", season: 'C7S4', images: { base: killswitchBase, gold: killswitchGold, cheatmaster: killswitchCheatMaster, loothacker: killswitchLootHacker, bountyhunter: killswitchBountyHunter, trickortreat: trtKillswitch }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Enter Hangtime with improved accuracy when aiming while jumping and falling. Accuracy increases with each Level Up!" },
  { id: "adventure", name: "Adventure", rarity: "Rare", season: 'C7S4', images: { base: adventureBase, gold: adventureGold, quack: quackAdventure, cheatmaster: adventureCheatMaster, loothacker: adventureLootHacker, bountyhunter: adventureBountyHunter, trickortreat: trtAdventure }, variants: ['base', 'gold', 'quack', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Upgrades a random item in the player's inventory with each Level Up!" },
  { id: "klombo", name: "Klombo", rarity: "Mythic", season: 'C7S4', images: { base: klomboBase, gold: klomboGold, quack: quackKlombo, cheatmaster: klomboCheatMaster, loothacker: klomboLootHacker, bountyhunter: klomboBountyHunter, trickortreat: trtKlombo }, variants: ['base', 'gold', 'quack', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Grants random items at each level, only levels up by consuming items. Item quality increases with each Level Up!" },
  { id: "jonesy", name: "Jonesy", rarity: "Rare", season: 'C7S4', images: { base: jonesyBase, gold: jonesyGold, quack: quackJonesy, cheatmaster: jonesyCheatMaster, loothacker: jonesyLootHacker, bountyhunter: jonesyBountyHunter, trickortreat: trtJonesy }, variants: ['base', 'gold', 'quack', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Recover some health or shields after being damaged after a short duration. Increase amount healed with each Level Up!" },
  { id: "sonic", name: "Sonic", rarity: "Epic", season: 'C7S4', images: { base: sonicBase, gold: sonicGold, cheatmaster: sonicCheatMaster, loothacker: sonicLootHacker, bountyhunter: sonicBountyHunter, trickortreat: trtSonic }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Gotta Go Fast! Sprint faster with each Level Up!" },
  { id: "crown", name: "Crown", rarity: "Mythic", season: 'C7S4', images: { base: crownBase, gold: crownGold, cheatmaster: crownCheatMaster, loothacker: crownLootHacker, bountyhunter: crownBountyHunter, trickortreat: trtCrown }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Only levels up by winning matches. Level up faster with Crown Wins. New variants unlocked after mastering!" },
  { id: "eight-bit", name: "8-Bit", rarity: "Rare", season: 'C7S4', images: { base: eightBitBase, gold: eightBitGold, cheatmaster: eightBitCheatMaster, loothacker: eightBitLootHacker, bountyhunter: eightBitBountyHunter, trickortreat: trtEightBit }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Find an 8-Bit Shotgun in your first chest and gain a score multiplier for it." },
  { id: "storm-scout", name: "Storm Scout", rarity: "Rare", season: 'C7S4', images: { base: stormScoutBase, gold: stormScoutGold, cheatmaster: stormScoutCheatMaster, loothacker: stormScoutLootHacker, bountyhunter: stormScoutBountyHunter, trickortreat: trtStormScout }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Applies Overdrive after taking a certain amount of storm damage. Reveals future Storm Circles at max level. Reduces damage to trigger overdrive with each Level Up!" },
  { id: "x-ray", name: "X-Ray", rarity: "Legendary", season: 'C7S4', images: { base: xrayBase, gold: xrayGold, cheatmaster: xrayCheatMaster, loothacker: xrayLootHacker, bountyhunter: xrayBountyHunter, trickortreat: trtXRay }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Periodically mark enemies in an area around you. Mark more often and in a larger radius with each Level Up!" },
  { id: "overshield", name: "Overshield", rarity: "Epic", season: 'C7S4', images: { base: overshieldBase, gold: overshieldGold, cheatmaster: overshieldCheatMaster, loothacker: overshieldLootHacker, bountyhunter: overshieldBountyHunter, trickortreat: trtOvershield }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Grants overshield, scaling with level." },
  { id: "mega-man", name: "Mega Man", rarity: "Rare", season: 'C7S4', images: { base: megaManBase }, variants: ['base'], baseAbility: "Slip and slide around with reduced friction while Sliding. Slide farther with each Level Up!" },
  { id: "onigiri", name: "Onigiri", rarity: "Rare", season: 'C7S4', images: { base: onigiriBase, gold: onigiriGold, cheatmaster: onigiriCheatMaster, loothacker: onigiriLootHacker, bountyhunter: onigiriBountyHunter, trickortreat: trtOnigiri }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Applies Overdrive after eating or drinking a Consumable. Overdrive lasts longer with each Level Up!" },

  // --- NEW WAVE 2 SPRITES ---
  { id: "blinky", name: "Blinky", rarity: "Legendary", season: 'C7S4', images: { base: blinkyBase, gold: blinkyGold, cheatmaster: blinkyCheatMaster, loothacker: blinkyLootHacker, bountyhunter: blinkyBountyHunter, trickortreat: trtBlinky }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Grants cloak for a duration when you take damage. Cloak duration increases with each Level Up!" },
  { id: "birthday", name: "Birthday", rarity: "Rare", season: 'C7S4', images: { base: birthdayBase, gold: birthdayGold, cheatmaster: birthdayCheatMaster, loothacker: birthdayLootHacker, bountyhunter: birthdayBountyHunter, trickortreat: trtBirthday }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Opening chests has a chance to spawn a piece of cake. Eliminations can spawn cake at max level. Chance to spawn cake increases with each Level Up!" },
  { id: "crash-bandicoot", name: "Crash Bandicoot", rarity: "Legendary", season: 'C7S4', images: { base: crashBandicootBase, gold: crashBandicootGold, cheatmaster: crashBandicootCheatMaster, loothacker: crashBandicootLootHacker, bountyhunter: crashBandicootBountyHunter, trickortreat: trtCrashBandicoot }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "(Active - Jump In Air) Triggers a whirlwind attack, damaging and knocking back nearby enemies. Damage increases and cooldown decreases with each Level Up!" },
  { id: "pond", name: "Pond", rarity: "Epic", season: 'C7S4', images: { base: pondBase, gold: pondGold, cheatmaster: pondCheatMaster, loothacker: pondLootHacker, bountyhunter: pondBountyHunter, trickortreat: trtPond }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "(Active) - Jump shortly after landing to trigger a Super Jump, if charges are present. Gain charges over time. Super jump strength increases and cooldown decreases with each Level Up!" },
  { id: "morgana", name: "Morgana", rarity: "Epic", season: 'C7S4', images: { base: morganaBase, gold: morganaGold, cheatmaster: morganaCheatMaster, loothacker: morganaLootHacker, bountyhunter: morganaBountyHunter, trickortreat: trtMorgana }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Increases the effectiveness of healing items. Healing effectiveness increases with each Level Up!" },

  // --- NEW WAVE 3 SPRITES ---
  { id: "spooky-dash", name: "Spooky Dash", rarity: "Mythic", season: 'C7S4', images: { base: spookyBase, gold: spookyGold, quack: quackSpooky, cheatmaster: spookyCheatMaster, loothacker: spookyLootHacker, bountyhunter: spookyBountyHunter, trickortreat: trtSpookyDash }, variants: ['base', 'gold', 'quack', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "(Active - Jump in Air) Spooky Dash lets you phase through some objects. Gains charge over time. Charge cooldown decreases with each Level Up!" },
  { id: "vampire", name: "Vampire", rarity: "Legendary", season: 'C7S4', images: { base: vampireBase, gold: vampireGold, cheatmaster: vampireCheatMaster, loothacker: vampireLootHacker, bountyhunter: vampireBountyHunter, trickortreat: trtVampire }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Recover health when damaging an enemy. Health recovered percent increases with each Level Up!" },
  { id: "the-deer", name: "The Deer", rarity: "Legendary", season: 'C7S4', images: { base: deerBase, gold: deerGold, cheatmaster: deerCheatMaster, loothacker: deerLootHacker, bountyhunter: deerBountyHunter, trickortreat: trtTheDeer }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Melee attacks deal more damage. Melee attack damage increases with each Level Up!" },
  { id: "dumpster-dive", name: "Dumpster Dive", rarity: "Epic", season: 'C7S4', images: { base: dumpsterBase, gold: dumpsterGold, cheatmaster: dumpsterCheatMaster, loothacker: dumpsterLootHacker, bountyhunter: dumpsterBountyHunter, trickortreat: trtDumpster }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Food provides bonus healing. Find food when jumping out of hiding props, and a small chance when opening containers. Find better food with each Level Up!" },

  // --- NEW WAVE 4 SPRITES ---
  { id: "honey", name: "Honey", rarity: "Epic", season: 'C7S4', images: { base: honeyBase, gold: honeyGold, cheatmaster: honeyCheatMaster, loothacker: honeyLootHacker, bountyhunter: honeyBountyHunter, trickortreat: trtHoney }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Chance to spawn bees at the hit location upon dealing damage with a ranged weapon." },
  { id: "one-wish-willow", name: "One Wish Willow", rarity: "Mythic", season: 'C7S4', images: { base: oneWishWillowBase, gold: oneWishWillowGold, cheatmaster: oneWishWillowCheatMaster, loothacker: oneWishWillowLootHacker, bountyhunter: oneWishWillowBountyHunter, trickortreat: trtOneWishWillow }, variants: ['base', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'], baseAbility: "Extract other players equipped Sprites when eliminating them. Push everything away when damaged. Gets upset when removed and marks you on the map." },

  // --- CHAPTER 7 : MS SPRITES (a whole new season) ---
  { id: "halfpeeld", name: "Halfpeel'd", rarity: "Rare", season: 'C7MS', images: { base: halfpeeldBase, gold: halfpeeldGold, fortune: halfpeeldFortune, cursed: halfpeeldCursed }, variants: ['base', 'gold', 'fortune', 'cursed'], baseAbility: "Marks eliminations on the map. Effect radius increases with each level up!" },
  { id: "re-pete", name: "Re-Pete", rarity: "Rare", season: 'C7MS', images: { base: rePeteBase, gold: rePeteGold, fortune: rePeteFortune, cursed: rePeteCursed }, variants: ['base', 'gold', 'fortune', 'cursed'], baseAbility: "Increases reload speed, with a chance that reloading refunds ammo. Reload faster and higher chance of ammo refunds with each Level Up!" },
  { id: "barry-ofish", name: "Barry O'Fish", rarity: "Rare", season: 'C7MS', images: { base: barryOFishBase, gold: barryOFishGold, fortune: barryOFishFortune, cursed: barryOFishCursed }, variants: ['base', 'gold', 'fortune', 'cursed'], baseAbility: "Reduces tactical sprint stamina drain when in water. Gain Slap at max level!" },
  { id: "chester", name: "Chester", rarity: "Epic", season: 'C7MS', images: { base: chesterBase, gold: chesterGold, fortune: chesterFortune, cursed: chesterCursed }, variants: ['base', 'gold', 'fortune', 'cursed'], baseAbility: "Grants a chance to spawn extra loot from Treasure Chests and nullifies fall damage. Increased chance of spawning an extra loot item with each Level Up!" },
  { id: "exmarks", name: "Exmarks", rarity: "Epic", season: 'C7MS', images: { base: exmarksBase, gold: exmarksGold, fortune: exmarksFortune, cursed: exmarksCursed }, variants: ['base', 'gold', 'fortune', 'cursed'], baseAbility: "Reveals Treasure Maps and Wanted Posters. Spawns a Treasure Map at Max Level!" },
  { id: "wayfinder", name: "Wayfinder", rarity: "Rare", season: 'C7MS', images: { base: wayfinderBase, gold: wayfinderGold, fortune: wayfinderFortune, cursed: wayfinderCursed }, variants: ['base', 'gold', 'fortune', 'cursed'], baseAbility: "Reveals Sprites nearby and grants more items when opening Buried Chests. Sprite detection radius increases with each Level Up!" },
  { id: "kelper", name: "Kelper", rarity: "Epic", season: 'C7MS', images: { base: kelperBase, gold: kelperGold, fortune: kelperFortune, cursed: kelperCursed }, variants: ['base', 'gold', 'fortune', 'cursed'], baseAbility: "Restores health over time when in water. Increased amount of health with each Level Up!" },
  { id: "sweet-dreams", name: "Sweet Dreams", rarity: "Mythic", season: 'C7MS', images: { base: sweetDreamsBase }, variants: ['base'], baseAbility: "Grants a random item at each level, exploding with Mythic loot at Max Level. Loot value increases at each Level Up!" },
  { id: "lil-squibbly", name: "Lil' Squibbly", rarity: "Epic", season: 'C7MS', images: { base: lilSquibblyBase, gold: lilSquibblyGold, fortune: lilSquibblyFortune, cursed: lilSquibblyCursed }, variants: ['base', 'gold', 'fortune', 'cursed'], baseAbility: "Jumping into a fishing hole fishes it and gives some bonus loot. Get more loot as you level up." },
  { id: "lil-flacko", name: "Lil' Flacko", rarity: "Legendary", season: 'C7MS', images: { base: lilFlackoBase, gold: lilFlackoGold, fortune: lilFlackoFortune, cursed: lilFlackoCursed }, variants: ['base', 'gold', 'fortune', 'cursed'], baseAbility: "Creates a small shockwave on landing, knocking back enemies. Increased knockback strength with each Level Up!" },
  { id: "lil-uzi-vert-jr", name: "Lil' Uzi Vert Jr.", rarity: "Legendary", season: 'C7MS', images: { base: lilUziVertJrBase, gold: lilUziVertJrGold, fortune: lilUziVertJrFortune, cursed: lilUziVertJrCursed }, variants: ['base', 'gold', 'fortune', 'cursed'], baseAbility: "Generates a Chug Splash effect when restoring shields. Decreased cooldown with each Level Up!" },
  { id: "plundarrgh", name: "Plundarrgh", rarity: "Mythic", season: 'C7MS', images: { base: plundarrghBase, gold: plundarrghGold, fortune: plundarrghFortune, cursed: plundarrghCursed }, variants: ['base', 'gold', 'fortune', 'cursed'], baseAbility: "Opening Chest grants increased pickaxe speed and movement speed." },
  { id: "transponder-snail", name: "Transponder Snail", rarity: "Mythic", season: 'C7MS', images: { base: transponderSnailBase }, variants: ['base'], baseAbility: "Grants extra resources on pickup, with Teammates who also have this Sprite equipped receiving some extra resources as well! Increased amount of resources received at each Level Up!" },

  // --- CHAPTER 7 : MS SPRITES (wave 2) ---
  { id: "squiplash", name: "Squiplash", rarity: "Epic", season: 'C7MS', images: { base: squiplashBase, gold: squiplashGold, fortune: squiplashFortune, cursed: squiplashCursed }, variants: ['base', 'gold', 'fortune', 'cursed'], baseAbility: "Deploys a Healing Smoke Bomb at low health. Decreased cooldown and increased duration and healing with each Level Up!" },
  { id: "sir-oscar-the-second", name: "Sir Oscar the Second", rarity: "Legendary", season: 'C7MS', images: { base: sirOscarBase, gold: sirOscarGold, fortune: sirOscarFortune, cursed: sirOscarCursed }, variants: ['base', 'gold', 'fortune', 'cursed'], baseAbility: "Grants increased Pickaxe damage, also gives a temporary speed boost when your Shield breaks. Increased Pickaxe damage and speed boost with each Level Up!" },
  { id: "mini-miku", name: "Mini Miku", rarity: "Mythic", season: 'C7MS', images: { base: miniMikuBase, gold: miniMikuGold, fortune: miniMikuFortune, cursed: miniMikuCursed }, variants: ['base', 'gold', 'fortune', 'cursed'], baseAbility: "Grants a Friendship Bubble when emoting with other players. Decreased cooldown with each Level Up!" },
  { id: "zee", name: "Zee", rarity: "Mythic", season: 'C7MS', images: { base: zeeBase }, variants: ['base'], baseAbility: "Grants regenerating Zero Point dash charges. Max charges increase and recharge time decrease with Level Up!" },

  // --- CHAPTER 8 : SEASON 1 SPRITES ---
  { id: "nox", name: "Nox", rarity: "Legendary", season: 'C8S1', images: { base: noxBase, infinite: noxInfinite, outoftime: noxOutOfTime }, variants: ['base', 'infinite', 'outoftime'], baseAbility: "All cooldown and recharge times are reduced! Reduction increases with each Level Up!" },
  { id: "specks", name: "Specks", rarity: "Rare", season: 'C8S1', images: { base: specksBase, infinite: specksInfinite }, variants: ['base', 'infinite'], baseAbility: "Sprites in your inventory gain a percentage of the Sprite XP you gain. Percentage increases with each Level Up!" },
  { id: "stitchup", name: "Stitchup", rarity: "Rare", season: 'C8S1', images: { base: stitchupBase, infinite: stitchupInfinite }, variants: ['base', 'infinite'], baseAbility: "All healing effects now heal for more! Bonus increases with each Level Up!" },
  { id: "fixem", name: "Fixem", rarity: "Rare", season: 'C8S1', images: { base: fixemBase, infinite: fixemInfinite }, variants: ['base', 'infinite'], baseAbility: "Vehicles you ride have extra health and consume fuel more slowly. Extra health increases with each Level Up!" },
  { id: "burdie", name: "Burdie", rarity: "Epic", season: 'C8S1', images: { base: burdieBase, infinite: burdieInfinite }, variants: ['base', 'infinite'], baseAbility: "Allies near you get a portion of any healing consumable you use. Shared amount increases with each Level Up!" },
  { id: "durrry", name: "Durrry", rarity: "Epic", season: 'C8S1', images: { base: durrryBase, infinite: durrryInfinite }, variants: ['base', 'infinite'], baseAbility: "Chance to find food when looting containers and food grants bonus healing! Chance increases with each Level Up!" },
  { id: "maddival", name: "Maddival", rarity: "Epic", season: 'C8S1', images: { base: maddivalBase, infinite: maddivalInfinite }, variants: ['base', 'infinite'], baseAbility: "When your shield breaks, a shield bubble jr. spawns on top of you! Bubble duration increases with each Level Up!" },
  { id: "cammo", name: "Cammo", rarity: "Legendary", season: 'C8S1', images: { base: cammoBase, infinite: cammoInfinite }, variants: ['base', 'infinite'], baseAbility: "Gain ammo with each Level Up! At max level, each elimination grants ammo!" },
  { id: "dirk", name: "Dirk", rarity: "Legendary", season: 'C8S1', images: { base: dirkBase, infinite: dirkInfinite }, variants: ['base', 'infinite'], baseAbility: "Remaining crouched for a few seconds grants cloak for a duration. Duration increases with each Level Up!" },
  { id: "fin", name: "Fin", rarity: "Mythic", season: 'C8S1', images: { base: finBase, infinite: finInfinite }, variants: ['base', 'infinite'], baseAbility: "While you're an Infinite and at max level, you can equip 2 Infinite rarity items. Eliminating other Infinites levels this sprite up to max." }
];

const PATCH_NOTES = [
  {
    version: "v4.0.0",
    date: "12/06/2026",
    title: "Chapter 8: Season 1 and a Fresh New Look",
    changes: [
      "10 NEW SPRITES! Nox, Specks, Stitchup, Fixem, Burdie, Durrry, Maddival, Cammo, Dirk and Fin kick off Ch 8: S1.",
      "New Infinite Variant: Every new Sprite has one. While in Infinite POIs, you passively gain Sprite Dust every few seconds.",
      "Nox also comes in a bonus Out of Time variant.",
      "Ch 8: S1 Everywhere: Filter by the new season and see it on your Collector Card. Ch 7: MS Sprites can still be traded and marked as extraction targets.",
      "A fresh new look: cleaner screens, easier-to-read text and a simpler top bar. News, Support and Settings are now under the ··· button, and Reset collection moved into Settings.",
      "Titles: Buy one in the Black Market to show under your name and next to your Comms posts.",
      "🛡️ Streak Shield: Miss a Daily Radar day and keep your streak. Hold up to 2.",
      "Squad Pet Leaderboard: See whose pet has lived longest, on your Squad tab and on every profile.",
      "Comms has a new Squad tab with just your friends' posts.",
      "❄️ Frostfall: A new limited aura in the Black Market for December only. 2,500 Fragments.",
      "Fixed a bug with profile editing and Black Market auras."
    ]
  },
  {
    version: "v3.1.0",
    date: "11/12/2026",
    title: "Gold Is Back in Ch 7: MS!",
    changes: [
      "4 NEW SPRITES! Squiplash, Sir Oscar the Second, Mini Miku and Zee join the Ch 7: MS pool.",
      "Gold Variants Return: Gold is now available for Halfpeel'd, Re-Pete, Barry O'Fish, Chester, Exmarks, Wayfinder, Kelper, Lil' Squibbly, Lil' Flacko, Lil' Uzi Vert Jr., Plundarrgh, Squiplash, Sir Oscar the Second and Mini Miku. Zee only comes in Base."
    ]
  },
  {
    version: "v3.0.0",
    date: "11/01/2026",
    title: "Chapter 7: MS Has Arrived!",
    changes: [
      "13 NEW SPRITES! Halfpeel'd, Re-Pete, Barry O'Fish, Wayfinder, Chester, Exmarks, Kelper, Lil' Squibbly, Lil' Flacko, Lil' Uzi Vert Jr., Plundarrgh, Sweet Dreams and Transponder Snail join the pool.",
      "New Variants: Fortune reveals nearby Chests and Cursed gives you a special bonus. Sweet Dreams and Transponder Snail only come in Base.",
      "Ch 7: MS Everywhere: Filter by the new season in your Sprites list, friend views and profile cards, and see it on your Collector Card.",
      "Vaulted Seasons: Season 3 and Season 4 Sprites are now vaulted. Trades and extraction targets only list Ch 7: MS Sprites, but vaulted Sprites still count in your collection and can be raised as pets.",
      "New Limited Aura: Harvest Feast is in the Black Market through November 30. Spectral Haunt has left the shop for good, but everyone who got it keeps it.",
      "Sprite Pet Closet: the Black Market now sells 7 accessories (hats, a halo, orbiting stars) and 6 room themes for your Sprite Pet. Buy them once, then pick them from the new Wardrobe button on your pet."
    ]
  },
  {
    version: "v2.9.0",
    date: "10/15/2026",
    title: "Wave 4 Sprites & More Quack Variants!",
    changes: [
      "New Sprites: Honey (Epic) and One Wish Willow (Mythic) have joined the pool, each with Base, Gold, Cheat Master, Loot Hacker, Bounty Hunter and Trick or Treat variants.",
      "More Quack Variants: Adventure, Bush, Jonesy, Klombo and Spooky Dash now have a Quack variant to collect."
    ]
  },
  {
    version: "v2.8.0",
    date: "10/05/2026",
    title: "Meet the Sprite Pet & More!",
    changes: [
      "🐾 NEW: SPRITE PET! Adopt any Sprite you've collected, then feed it, play with it, bathe it and tuck it in. Neglect it and it won't make it! Your longest-lived Sprite shows on your profile card.",
      "Make It Yours: Name your pet when you adopt it (permanent, and only you can see it). It reacts when you tap it, and its room follows your phone's clock.",
      "Mini-Games & Reminders: Play Which Chest?, Left or Right and Memory Match, and turn on optional reminders in the iOS and Android apps.",
      "Filter Fixes: Mastered and Unmastered chips now show only the matching dots, a status picked on one tab no longer lingers on the other, and empty lists explain why.",
      "More Fixes: Overshield is now Epic and blocking a player hides their Comms posts right away."
    ]
  },
  {
    version: "v2.7.0",
    date: "10/02/2026",
    title: "Halloween Event, Profile Overhaul & Wave 3 Sprites!",
    changes: [
      "🎃 LIMITED TIME AURA: The animated 'Spectral Haunt' Profile Aura has arrived in the Black Market! Attainable for 1,250 Fragments, it will vanish from the store at the end of October—buy it now and keep it forever!",
      "Modernized Profile Cards: Completely overhauled the profile UI with a sleek glassmorphic design, dynamic avatar headshots from your #1 Trophy slot, and cleanly labeled social link pills.",
      "Real-Time Season Filters: You can now toggle between All Seasons, C7S3, and C7S4 directly on profile cards to update collection and mastery percentages in real-time.",
      "Wave 3 Sprites & 'Trick or Treat' Variant: Spooky Dash, Vampire, The Deer, and Dumpster Dive have entered the pool, alongside the new orange-themed Trick or Treat variant (chance to find candy when opening containers).",
      "Black Market Price Cuts: Permanently slashed fragment prices on Tiers 1–3 Auras (1,000 / 2,500 / 5,000) to make styling your profile more accessible.",
      "Slot Bug Fixes: Resolved the visual free-unlock bug for the 5th Trophy and 4th Extraction Target slots so they correctly tie to database purchase flags."
    ]
  },
  {
    version: "v2.6.0",
    date: "10/01/2026",
    title: "Wave 3 Sprites & Export Fixes!",
    changes: [
      "New Sprites Dropped: Spooky Dash, Vampire, The Deer, and Dumpster Dive have officially entered the tracking pool for Chapter 7 Season 4!",
      "Collector Card Export Fix: Resolved a critical iOS engine bug where exported Collector Cards would occasionally save with blank images. Your full high-res collection should now export perfectly to your camera roll on all devices.",
      "Accidental Tap Prevention: Increased the long-press timer on tracking dots to 1.2 seconds to prevent accidental checkmarks while scrolling through your list.",
      "Restored Intel: Restored the missing variant ability descriptions for Cube, Gem, and Quack inside the Inspection Modal."
    ]
  },
  {
    version: "v2.5.0",
    date: "09/26/2026",
    title: "The Collector Card Update!",
    changes: [
      "Collector Card Export: Flex your full inventory! You can now generate and download a high-res poster of your entire collection directly from your Profile to share with your Squad.",
      "Enhanced Mobile UI: We've scaled up the Sprite thumbnails and variant dots across the app to make viewing, tapping, and tracking much easier on mobile devices.",
      "Visual Polish: Squashed a rendering bug with our CSS engine to ensure your variant borders and Mastery rings glow with the correct colors.",
      "Backend Fortification: Deployed massive database security upgrades to protect the Black Market economy and ensure robust data integrity for all players."
    ]
  },
  {
    version: "v2.4.1",
    date: "09/21/2026",
    title: "The @Mention Update & Hotfixes!",
    changes: [
      "Targeted Comms Alerts: The @mention system is live! Tag other hunters by their Sprite ID in your replies to instantly ping them.",
      "Smart Thread Tracking: The 'My Posts' tab and individual threads will now pulse with a red badge so you know exactly which transmission received a reply.",
      "UI Optimization: Resolved a critical issue where corrupted profile data was causing broken avatar images to appear in the Comms feed.",
      "Filter Patch: Fixed a strict-spacing bug that was preventing the Loot Hacker and Bounty Hunter variants from filtering correctly."
    ]
  },
  {
    version: "v2.4.0",
    date: "09/17/2026",
    title: "New Sprites & The Bounty Hunter Variant!",
    changes: [
      "New Sprites Dropped: Blinky, Birthday, Crash Bandicoot, Pond, and Morgana have officially entered the tracking pool for Chapter 7 Season 4!",
      "New Variant Discovered: The 'Bounty Hunter' variant is now live! These aggressive variants gain XP strictly through eliminations and offer a chance to extract Sprites directly from defeated opponents.",
      "Database Sync: All existing Chapter 7 Season 4 Sprites have been updated to include the new Bounty Hunter tracking dots."
    ]
  },
  {
    version: "v2.3.1",
    date: "09/10/2026",
    title: "Comms Optimization & Bug Fixes!",
    changes: [
      "Touch Controls Fixed: Resolved a touch-interference bug where long-pressing a Sprite occasionally reversed its collection status.",
      "Tracker Accuracy: Corrected Killswitch's rarity to Legendary and successfully decrypted the missing Storm Scout Loot Hacker variant.",
      "Comms Network Upgrades: Added duplicate-transmission protection to prevent Trade Board spam, improved network scrolling, and implemented an auto-cleaning cycle to keep the feed lightning fast."
    ]
  },
  {
    version: "v2.3.0",
    date: "09/03/2026",
    title: "The Loot Hacker Update!",
    changes: [
      "New Sprites: X-Ray, Overshield, Mega Man, and Onigiri have been added to the tracking pool!",
      "New Variant Discovered: Track down the elusive 'Loot Hacker' variant across majority of C7S4 Sprites.",
      "Restored Intel: Variant ability descriptions have been restored inside the Inspection Modal."
    ]
  },
  {
    version: "v2.2.2",
    date: "08/27/2026",
    title: "Official iOS Release & App Store Launch!",
    changes: [
      "🍏 Official iOS Launch: The Spritedex is officially live on the Apple App Store! Head over to the Support tab for the direct download link.",
      "The Perfect Trade Algorithm: Instantly spot 1-for-1 matches on the Trade Board with glowing emerald borders and dedicated badges.",
      "Custom Trade Filters: Filter out the noise with the 'Perfect Matches Only' toggle switch in the Trades tab.",
      "Community Safety Suite: Implemented user blocking and report moderation tools."
    ]
  },
  {
    version: "v2.2.1",
    date: "08/26/2026",
    title: "Perfect Trades & Push Notifications!",
    changes: [
      "The Perfect Trade Algorithm: The Trade Board now actively cross-references your personal collection against global offers. If a 1-for-1 match is possible, the transmission pops with a glowing emerald border and a 'Perfect Trade' badge!",
      "Custom Trade Filters: Added a frictionless 'Perfect Matches Only' toggle switch to the Trades tab, allowing you to instantly clear the clutter and only see actionable trades.",
      "Reply Push Notifications: Get instantly notified on your lock screen the moment another hunter replies to your Comms transmission!",
      "Live In-App Alerts: Added a glowing red indicator to the navigation bar and a live banner inside the Comms feed so you never miss a conversation.",
      "Community Safety: Implemented stricter reporting tools, direct user blocking, a 'Manage Blocked Users' settings menu, and an official EULA to keep the network safe.",
      "Streamlined UI: Cleaned up the inspection modals by completely removing the legacy Summon Cost and Sprite Dust requirements."
    ]
  },
  {
    version: "v2.1.0",
    date: "08/21/2026",
    title: "The Black Market & Comms Upgrades!",
    changes: [
      "The Black Market: Spend your vaulted fragments! Unlock animated Profile Auras, a 5th Trophy Slot, and a 4th Extraction Target slot.",
      "Comms Avatars: Your #1 Trophy Case Sprite now dynamically appears as your official avatar headshot in the global Comms feed.",
      "Flex Your Aura: Equipped Auras now actively glow and animate around your posts in the Comms feed.",
      "Radar Payout Buff: Increased the Daily Radar sweep payouts! Standard sweeps now grant 125 fragments, with anomalies paying out up to 600.",
      "Trade Board Integrity: The Trade Board now actively filters out vaulted Sprites to keep offers focused strictly on the current season."
    ]
  },
  {
    version: "v2.0.0",
    date: "08/20/2026",
    title: "The Social Update & Chapter 7 Season 4!",
    changes: [
      "Global Comms Network: A brand new live social feed! Broadcast messages, coordinate with your squad, and negotiate drops on the dedicated Trade Board.",
      "Community Hub: Join the official SpriteDex Discord directly from the Support tab to connect with other hunters and get live leak bot updates.",
      "New Season Drop: 12 brand new Sprites added to the collection pool for Chapter 7 Season 4.",
      "New Variant: The 'Cheat Master' variant has been discovered! Button mash your way to victory.",
      "Dynamic Tracking: Collection and Mastery vault percentages now dynamically adjust based on which Season you filter by."
    ]
  },
  {
    version: "v1.10.0",
    date: "08/16/2026",
    title: "Official Live News & UI Upgrades!",
    changes: [
      "Live News & Intel: Added a dedicated, standalone news terminal that pulls official Fortnite MOTD (Message of the Day) updates directly from Epic Games in real-time.",
      "Dynamic Intel Cards: Overhauled the newsfeed UI with dynamic scaling, full-length transmission text, and high-res background banners.",
      "UI Optimization: Added a dedicated quick-access button to the top navigation bar to open the news terminal from anywhere."
    ]
  },
  {
    version: "v1.9.0",
    date: "08/12/2026",
    title: "Streaks, Live Timers & Long-Press Controls!",
    changes: [
      "Daily Streaks & Timers: The Daily Radar now tracks your consecutive sweeps with a glowing streak badge. Plus, a live 24-hour countdown tells you exactly when your next sweep is ready.",
      "Permanent AI Intel: Decrypted transmissions about the app now permanently pin to your radar screen until your next sweep instead of resetting.",
      "Long-Press Quick Action: Speed up your tracking! Long-press any variant dot from the main menu to instantly collect or master it",
      "Fractional Progress: Vault and Completion progress bars now display your exact fractional counts alongside your percentages."
    ]
  },
  {
    version: "v1.8.0",
    date: "08/09/2026",
    title: "Daily Radar, AI Intel & Squad Alerts!",
    changes: [
      "Squad Alerts: Get instant push notifications when a friend extracts a Sprite you've targeted.",
      "Daily Radar Sweep: Initiate a daily scan to recover Fragments for the upcoming Profile Shop.",
      "Decrypted AI Intel: The Radar now intercepts secure, AI-generated transmissions about live global stats.",
      "Leaderboard Tweaks: Squad names now light up to match your unlocked Profile Milestones! Unranked players are dimmed so your true ranks stand out."
    ]
  },
  {
    version: "v1.7.0",
    date: "08/05/2026",
    title: "Gems Officially Unlocked!",
    changes: [
      "Gems Unlocked: The vault doors are open! All Gem variants are now officially live and available to check off in your collection.",
      "Backend Integration: Live analytics and database syncing are now running fully in the cloud.",
      "Stats Integrity: All Vault stats and progression trackers have been refreshed to accommodate the official drop!"
    ]
  },
  {
    version: "v1.6.1",
    date: "08/03/2026",
    title: "Friend Comparisons & Navigation Tweaks!",
    changes: [
      "Squad Comparisons: We added 'I Need' and 'They Need' filters when viewing a friend's profile to easily see which Sprites you can trade or hunt together.",
      "Smooth Navigation: Full support for the native Android hardware back button and swipe-to-go-back gestures has been added for seamless app browsing.",
      "Iron Mouse Unlocked: The Mythic Iron Mouse Sprite is now officially live and available to check off in your collection!"
    ]
  },
  {
    version: "v1.6.0",
    date: "08/02/2026",
    title: "Player Profiles & Squad Upgrades!",
    changes: [
      "Custom Player Profiles: Edit your bio, show off your Epic ID, and link your Twitch, Kick, YouTube, and TikTok channels!",
      "Trophy Case: Feature up to 4 of your favorite or rarest Sprites on your profile for everyone to see.",
      "Glowing Milestone Themes: Unlock vibrant, glowing profile cards as you master Sprites and complete your collection.",
      "Pulsing Extraction Matches: Target matches now glow with bright cyan across entire friend cards for instant clarity.",
      "Vault Balancing: Iron Mouse and Gem variants are locked until their official drop on 8/6/26 so completion stats stay 100% accurate!"
    ]
  },
  {
    version: "v1.5.1",
    date: "07/31/2026",
    title: "New Sprites!",
    changes: [
      "New Sprites Dropped: Added the Mythic John Wick Sprite, alongside newly discovered Llama, Iron Mouse, and Peely Sprites.",
      "Gem & Quack Sprites Unlocked: All variants are now live in-game and ready to be checked off in your collection!",
      "Cloud Accounts: Spritedex securely syncs your collection to the cloud so you never lose your progress.",
      "Clean UI Update: Re-proportioned Sprite cards and radio dots for a sleek, uncrowded viewing experience.",
      "Sorting Options: You can now sort alphabetically or by Rarity from the filters tab."
    ]
  },
  {
    version: "v1.4.0",
    date: "07/23/2026",
    title: "Cube Variants & Interface Separation",
    changes: [
      "New Variants: The elusive Cube variant has been discovered for 8 Sprites! Track them in your collection today.",
      "Interface Separation: The Sprites tab is now exclusively for tracking collection. The Mastery Vault securely handles all Level 5 crown progression independently.",
      "Mastery Overlays: Crowns now brilliantly overlay onto their respective variant radio dots within the Mastery Vault.",
      "Support Feature: Added a way to support the app directly through the Support tab."
    ]
  },
  {
    version: "v1.5.0",
    date: "07/16/2026",
    title: "UI & High-Res Overhaul",
    changes: [
      "Massive UI Overhaul: The streamlined list format is now the standard for maximum clarity. All mastery functions are strictly moved to the Mastery Vault.",
      "Inspection Modal: Tapping any Sprite now opens a crisp, high-resolution modal to view stats, inspect variants, and log your collection!",
      "New Sprites: Welcome the Air (Rare), Seven (Legendary), Batman (Mythic), Vini Jr (Mythic), and Pollo (Mythic) Sprites to the tracking pool!",
      "Filter Dropdown: We've added a clean new filter menu so you can easily sort by Rarity, Variant, and Collection Status."
    ]
  }
];

// Absolute total for profile milestone unlocks
const totalPossibleStatic = SPRITES_DATABASE.reduce((acc, sprite) => acc + sprite.variants.filter(v => !isVariantLocked(sprite.id, v)).length, 0);

// --- MILESTONES FOR COLLECTOR CARD UNLOCKS ---
const MILESTONES = [
  { type: 'mastery', count: 10, name: "Bronze Initiate", bg: "bg-gradient-to-br from-amber-900/40 to-orange-900/20 border-amber-700/50", glow: "shadow-[0_0_20px_rgba(180,83,9,0.8)] border-amber-500", textColor: "text-amber-500" },
  { type: 'mastery', count: 25, name: "Silver Hunter", bg: "bg-gradient-to-br from-slate-400/20 to-slate-300/10 border-slate-400/50", glow: "shadow-[0_0_20px_rgba(148,163,184,0.8)] border-slate-400", textColor: "text-slate-400" },
  { type: 'mastery', count: 50, name: "Gold Striker", bg: "bg-gradient-to-br from-yellow-500/20 to-amber-500/10 border-yellow-400/50", glow: "shadow-[0_0_20px_rgba(250,204,21,0.8)] border-yellow-400", textColor: "text-yellow-400" },
  { type: 'mastery', count: 100, name: "Diamond Master", bg: "bg-gradient-to-br from-cyan-400/20 to-blue-500/10 border-cyan-400/50", glow: "shadow-[0_0_25px_rgba(34,211,238,0.8)] border-cyan-400", textColor: "text-cyan-400" },
  { type: 'collection', count: 100, isPercent: true, name: "The Collector", bg: "bg-gradient-to-br from-purple-600/20 to-fuchsia-500/10 border-purple-500/50", glow: "shadow-[0_0_25px_rgba(168,85,247,0.8)] border-purple-400", textColor: "text-purple-400" },
  { type: 'mastery', count: 100, isPercent: true, name: "True Perfection", bg: "bg-gradient-to-br from-rose-500/20 via-purple-500/20 to-cyan-500/20 border-rose-400/50", glow: "shadow-[0_0_30px_rgba(244,63,94,0.8)] border-rose-400", textColor: "text-rose-400" }
];

const getUnlockedMilestone = (collectedCount, masteredCount, unlockedArray = []) => {
  let highestIndex = -1;

  const colPercent = totalPossibleStatic > 0 ? Math.round((collectedCount / totalPossibleStatic) * 100) : 0;
  const mastPercent = totalPossibleStatic > 0 ? Math.round((masteredCount / totalPossibleStatic) * 100) : 0;

  if (masteredCount >= 10) highestIndex = Math.max(highestIndex, 0);
  if (masteredCount >= 25) highestIndex = Math.max(highestIndex, 1);
  if (masteredCount >= 50) highestIndex = Math.max(highestIndex, 2);
  if (masteredCount >= 100) highestIndex = Math.max(highestIndex, 3);
  if (colPercent >= 100) highestIndex = Math.max(highestIndex, 4);
  if (mastPercent >= 100) highestIndex = Math.max(highestIndex, 5);

  unlockedArray.forEach(name => {
    const idx = MILESTONES.findIndex(m => m.name === name);
    if (idx > highestIndex) highestIndex = idx;
  });

  return highestIndex >= 0 ? MILESTONES[highestIndex] : null;
};

const PROFANITY_LIST = ['fuck', 'shit', 'bitch', 'asshole', 'cunt', 'dick', 'pussy', 'whore', 'slut', 'fag', 'nigger', 'nigga', 'cock', 'bastard', 'crap'];

const VARIANT_INFO = {
  base: { name: "Base", color: "text-blue-400", bgColor: "bg-blue-400", borderColor: "border-blue-500/70" },
  gold: { name: "Gold", color: "text-amber-400", bgColor: "bg-amber-400", borderColor: "border-amber-500/70" },
  gummy: { name: "Gummy", color: "text-pink-500", bgColor: "bg-pink-500", borderColor: "border-pink-500/70" },
  galaxy: { name: "Galaxy", color: "text-purple-400", bgColor: "bg-purple-400", borderColor: "border-purple-500/70" },
  holofoil: { name: "Holofoil", color: "text-sky-400", bgColor: "bg-sky-400", borderColor: "border-sky-500/70" },
  cube: { name: "Cube", color: "text-violet-500", bgColor: "bg-violet-500", borderColor: "border-violet-500/70" },
  gem: { name: "Gem", color: "text-emerald-400", bgColor: "bg-emerald-400", borderColor: "border-emerald-500/70" },
  quack: { name: "Quack", color: "text-yellow-300", bgColor: "bg-yellow-300", borderColor: "border-yellow-500/70" },
  cheatmaster: { name: "Cheat Master", color: "text-green-500", bgColor: "bg-green-500", borderColor: "border-green-500/70" },
  loothacker: { name: "Loot Hacker", color: "text-purple-300", bgColor: "bg-purple-300", borderColor: "border-purple-500/70" },
  bountyhunter: { name: "Bounty Hunter", color: "text-red-500", bgColor: "bg-red-500", borderColor: "border-red-500/70" },
  trickortreat: { name: "Trick or Treat", color: "text-orange-500", bgColor: "bg-orange-500", borderColor: "border-orange-500/70" },
  fortune: { name: "Fortune", color: "text-rose-500", bgColor: "bg-rose-600", borderColor: "border-rose-500/70" },
  cursed: { name: "Cursed", color: "text-yellow-400", bgColor: "bg-yellow-400", borderColor: "border-yellow-500/70" },
  infinite: { name: "Infinite", color: "text-white", bgColor: "bg-white", borderColor: "border-white/70" },
  outoftime: { name: "Out of Time", color: "text-teal-400", bgColor: "bg-teal-400", borderColor: "border-teal-500/70" }
};

const SEASON_LABELS = { C7S3: 'Ch 7: S3', C7S4: 'Ch 7: S4', C7MS: 'Ch 7: MS', C8S1: 'Ch 8: S1' };
// Seasons whose Sprites can still be traded and marked as extraction targets. Any other season shows as Vaulted.
const ACTIVE_SEASONS = ['C7MS', 'C8S1'];

// Display names for the filter chips and badges that are looked up by key. Anything not listed shows as the key itself.
const LABELS = {
  all: "All", mythic: "Mythic", legendary: "Legendary", epic: "Epic", rare: "Rare", unknown: "Unknown",
  base: "Base", gold: "Gold", gummy: "Gummy", galaxy: "Galaxy", holofoil: "Holofoil", cube: "Cube", gem: "Gem", quack: "Quack", fortune: "Fortune", cursed: "Cursed", infinite: "Infinite", outoftime: "Out of Time",
  cheatmaster: "Cheat Master", loothacker: "Loot Hacker", bountyhunter: "Bounty Hunter", trickortreat: "Trick or Treat",
  "loot hacker": "Loot Hacker", "bounty hunter": "Bounty Hunter", "trick or treat": "Trick or Treat", "out of time": "Out of Time",
  collected: "Collected", missing: "Missing", i_need: "I Need", they_need: "They Need", mastered: "Mastered", unmastered: "Unmastered"
};
const label = (key) => LABELS[key] || key;

const RARITY_COLORS = { Mythic: "bg-yellow-400 text-black border-yellow-300 font-extrabold", Legendary: "bg-orange-500 text-white border-orange-400", Epic: "bg-purple-600 text-white border-purple-400", Rare: "bg-blue-600 text-white border-blue-400", Unknown: "bg-slate-500 text-white border-slate-400" };
const RARITY_BG_GRADIENTS = { Mythic: "from-yellow-400 via-yellow-600 to-amber-950", Legendary: "from-orange-500 via-orange-700 to-amber-950", Epic: "from-purple-600 via-purple-800 to-slate-950", Rare: "from-blue-500 via-blue-700 to-slate-950", Unknown: "from-slate-600 via-slate-800 to-slate-950" };
const RARITY_TEXT = { Mythic: "text-yellow-400", Legendary: "text-orange-400", Epic: "text-purple-400", Rare: "text-blue-400", Unknown: "text-slate-400" };
// Filter chips: one look everywhere, filled when picked.
const chipClass = (on) => `px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${on ? 'bg-cyan-400 border-cyan-300 text-slate-950 shadow-[0_0_12px_rgba(34,211,238,0.6)]' : 'border-slate-700 text-slate-300 hover:border-cyan-400/60'}`;
// Each rarity's neon: the card's edge and wash, and the frame round the picture (which lights up once you own one).
const RARITY_NEON = {
  Mythic: { card: 'border-yellow-400/35 from-yellow-400/15', frame: 'border-yellow-400/60 bg-yellow-400/10', lit: 'shadow-[0_0_18px_rgba(250,204,21,0.55)]' },
  Legendary: { card: 'border-orange-400/35 from-orange-500/15', frame: 'border-orange-400/60 bg-orange-500/10', lit: 'shadow-[0_0_18px_rgba(251,146,60,0.55)]' },
  Epic: { card: 'border-purple-400/35 from-purple-500/15', frame: 'border-purple-400/60 bg-purple-500/10', lit: 'shadow-[0_0_18px_rgba(192,132,252,0.55)]' },
  Rare: { card: 'border-blue-400/35 from-blue-500/15', frame: 'border-blue-400/60 bg-blue-500/10', lit: 'shadow-[0_0_18px_rgba(96,165,250,0.55)]' },
  Unknown: { card: 'border-slate-600/50 from-slate-500/10', frame: 'border-slate-500/60 bg-slate-500/10', lit: '' },
};
// One variant's circle. Collected glows in the variant's colour, still-missing keeps a faint ring of it.
const dotClass = ({ variant, locked, mastered, collected, held }) => {
  const info = VARIANT_INFO[variant];
  if (locked) return 'bg-slate-950/80 border-slate-800/60 opacity-60';
  if (mastered) return 'bg-yellow-900/40 border-yellow-400 shadow-[0_0_12px_rgba(250,204,21,0.7)]';
  if (collected) return `bg-slate-900 ${info?.borderColor} ${info?.color} shadow-[0_0_10px_currentColor]`;
  return `bg-slate-950 ${info?.borderColor} ${held ? '' : 'opacity-40'}`;
};
const RARITY_WEIGHT = { Mythic: 4, Legendary: 3, Epic: 2, Rare: 1, Unknown: 0 };

const timeAgo = (timestamp) => {
  if (!timestamp) return 'Just now';
  const dateObj = typeof timestamp.toDate === 'function' ? timestamp.toDate() : (timestamp instanceof Date ? timestamp : new Date(timestamp));
  if (isNaN(dateObj?.getTime())) return 'Just now';
  const seconds = Math.floor((new Date() - dateObj) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + 'y';
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + 'mo';
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + 'd';
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + 'h';
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + 'm';
  return Math.max(0, Math.floor(seconds)) + 's';
};

const TitleTag = ({ id }) => {
  const title = titleById(id);
  return title ? <span className={`text-xs font-medium ${title.color}`}>{title.name}</span> : null;
};

const NewsCard = ({ news }) => {
  const [imgFailed, setImgFailed] = useState(false);
  let safeImageUrl = news.imageUrl?.trim();

  if (safeImageUrl) {
    if (safeImageUrl.startsWith('//')) {
      safeImageUrl = `https:${safeImageUrl}`;
    } else if (safeImageUrl.startsWith('http://')) {
      safeImageUrl = safeImageUrl.replace(/^http:\/\//i, 'https://');
    }
  }

  const hasValidImage = Boolean(safeImageUrl && !imgFailed);

  return (
    <div className="relative w-full shrink-0 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg transition-all duration-300">
      {hasValidImage && (
        <img
          src={safeImageUrl}
          alt=""
          className="absolute inset-0 w-full h-full object-cover bg-slate-900"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
        />
      )}
      <div className={`relative z-10 w-full flex flex-col justify-end p-4 ${hasValidImage ? 'min-h-[160px] sm:min-h-[180px] bg-gradient-to-t from-black/95 via-black/80 to-transparent pt-28' : 'bg-slate-900/50'}`}>
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-[11px] font-semibold text-cyan-400 drop-shadow-md">{news.author}</span>
          {news.timestamp && <span className="text-[11px] tabular-nums text-slate-400 drop-shadow-md">{new Date(news.timestamp.toDate()).toLocaleDateString()}</span>}
        </div>
        <h3 className="text-base sm:text-lg font-semibold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] leading-tight">{news.title}</h3>
        {news.text && <p className="text-xs text-slate-300 leading-relaxed mt-2 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">{news.text}</p>}
      </div>
    </div>
  );
};

function MainApp() {
  const isIOS = Capacitor.getPlatform() === 'ios';
  const inputSizeClass = isIOS ? 'text-base' : 'text-sm';
  const responsiveInputSizeClass = isIOS ? 'text-base' : 'text-sm sm:text-base';

  const { user, signUp, logIn, logOut } = useAuth();

  const [isInitializing, setIsInitializing] = useState(true);
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [showBlockedUsersModal, setShowBlockedUsersModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showNewsModal, setShowNewsModal] = useState(false);
  const [showShopModal, setShowShopModal] = useState(false);
  const [petOverlay, setPetOverlay] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [resetSent, setResetSent] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [eulaAccepted, setEulaAccepted] = useState(false);

  const [spriteId, setSpriteId] = useState(null);
  const [isSettingSpriteId, setIsSettingSpriteId] = useState(false);
  const [desiredSpriteId, setDesiredSpriteId] = useState('');
  const [spriteIdError, setSpriteIdError] = useState('');

  const [currentView, setCurrentView] = useState('sprites');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // LocalStorage Defaulting
  const [seasonFilter, setSeasonFilter] = useState(localStorage.getItem('spritedex_seasonFilter') || 'All');
  const [profileSeasonFilter, setProfileSeasonFilter] = useState('All');
  const [fProfileSeasonFilter, setFProfileSeasonFilter] = useState('All');

  const [rarityFilter, setRarityFilter] = useState('All');
  const [variantFilter, setVariantFilter] = useState('All');
  const [savedStatusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('A-Z');

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showUnfriendConfirm, setShowUnfriendConfirm] = useState(null);
  const [selectedSprite, setSelectedSprite] = useState(null);
  const audioCtxRef = useRef(null);

  const [showPatchNotes, setShowPatchNotes] = useState(false);
  const [showTransmission, setShowTransmission] = useState(false);
  const [hasCheckedVersion, setHasCheckedVersion] = useState(false);

  const [collection, setCollection] = useState({});
  const [mastery, setMastery] = useState({});
  const [extractionTargets, setExtractionTargets] = useState([]);
  const [profileData, setProfileData] = useState({ bio: '', epicName: '', twitchName: '', tiktokName: '', youtubeName: '', kickName: '', trophies: [null, null, null, null, null], activeAura: null });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackStatus, setFeedbackStatus] = useState("idle");

  const [squadSearchQuery, setSquadSearchQuery] = useState('');

  const [showAddFriendInput, setShowAddFriendInput] = useState(false);
  const [friendSearchQuery, setFriendSearchQuery] = useState('');
  const [friendSearchResult, setFriendSearchResult] = useState(null);
  const [friendSearchStatus, setFriendSearchStatus] = useState('');

  const [pendingRequests, setPendingRequests] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);
  const [friendsList, setFriendsList] = useState([]);
  const [richFriends, setRichFriends] = useState([]);
  const [activeViewingFriend, setActiveViewingFriend] = useState(null);

  const [unlockedMilestones, setUnlockedMilestones] = useState([]);
  const [reputationVouches, setReputationVouches] = useState([]);
  const [blockedUsers, setBlockedUsers] = useState([]);
  const [hasUnreadReplies, setHasUnreadReplies] = useState(false);

  const clearUnreadReplies = async () => {
    setHasUnreadReplies(false);
    if (user) {
      try { await updateDoc(doc(db, "users", user.uid), { hasUnreadReplies: false }); } catch (e) { }
    }
  };

  const [fSearchQuery, setFSearchQuery] = useState('');
  const [showFFilters, setShowFFilters] = useState(false);
  const [fSeasonFilter, setFSeasonFilter] = useState('All');
  const [fRarityFilter, setFRarityFilter] = useState('All');
  const [fVariantFilter, setFVariantFilter] = useState('All');
  const [fStatusFilter, setFStatusFilter] = useState('All');
  const [fSortBy, setFSortBy] = useState('A-Z');

  const [fragments, setFragments] = useState(0);
  const [petItems, setPetItems] = useState([]); // Sprite Pet accessories and room themes bought in the Black Market
  const [petLook, setPetLook] = useState({}); // which of them the pet wears / lives in: { accessory, room }
  const [lastRadarSweep, setLastRadarSweep] = useState(null);
  const [sweepStreak, setSweepStreak] = useState(0);
  const [streakShields, setStreakShields] = useState(0);
  const [dailyIntel, setDailyIntel] = useState("");
  const [newsFeed, setNewsFeed] = useState([]);

  const [isSweeping, setIsSweeping] = useState(false);
  const [sweepResult, setSweepResult] = useState("");
  const [showRadarModal, setShowRadarModal] = useState(false);
  const [timeUntilNextSweep, setTimeUntilNextSweep] = useState("");
  const [canSweepToday, setCanSweepToday] = useState(false);

  const [activeHoldId, setActiveHoldId] = useState(null);
  const dotHoldTimer = useRef(null);
  const holdTimerRef = useRef(null);
  const [holdProgress, setHoldProgress] = useState(0);

  const [commsFilter, setCommsFilter] = useState('general');
  const [commsPosts, setCommsPosts] = useState([]);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [postText, setPostText] = useState("");
  const [postType, setPostType] = useState('general');
  const [postLookingFor, setPostLookingFor] = useState(null);
  const [postOffering, setPostOffering] = useState(null);
  const [editingPostId, setEditingPostId] = useState(null);
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [isExporting, setIsExporting] = useState(false);
  const [showPerfectOnly, setShowPerfectOnly] = useState(false);
  const [isSubmittingPost, setIsSubmittingPost] = useState(false);
  const [postLimit, setPostLimit] = useState(30);
  const [rawFetchedCount, setRawFetchedCount] = useState(0);

  // --- SUBCOLLECTION REPLIES STATE ---
  const [expandedPostId, setExpandedPostId] = useState(null);
  const [activeReplies, setActiveReplies] = useState([]);
  const [readThreadCounts, setReadThreadCounts] = useState(() => {
    try { return JSON.parse(localStorage.getItem('spritedex_thread_counts')) || {}; }
    catch { return {}; }
  });
  const [replyText, setReplyText] = useState("");
  const [isSubmittingReply, setIsSubmittingReply] = useState(false);
  const [showSpriteSelector, setShowSpriteSelector] = useState(false);
  const [selectorContext, setSelectorContext] = useState('extraction');
  const [targetSlotIndex, setTargetSlotIndex] = useState(null);
  const [trophySlotIndex, setTrophySlotIndex] = useState(null);

  const handleShareProfile = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      const element = document.getElementById('full-collection-export');
      if (!element) return;

      // --- 🍎 iOS WEBKIT HACK ---
      // Safari aggressively drops off-screen images to save RAM, causing blank boxes.
      // We run a fast "dry run" first to force the engine to cache and decode the sprites.
      await toPng(element, { cacheBust: true, style: { opacity: '1' } });

      // --- ACTUAL EXPORT ---
      // Now that WebKit is warmed up, it will capture all the images perfectly.
      const base64Image = await toPng(element, {
        pixelRatio: 2,
        backgroundColor: '#0b0c10',
        useCORS: true,
        cacheBust: true,
        style: {
          opacity: '1'
        }
      });

      if (Capacitor.isNativePlatform()) {
        const fileName = `Spritedex_CollectorCard_${new Date().getTime()}.png`;
        const savedFile = await Filesystem.writeFile({
          path: fileName,
          data: base64Image.split(',')[1],
          directory: Directory.Cache
        });

        await Share.share({
          title: 'My Spritedex Profile',
          text: `Check out my Collector Card! Add me: @${spriteId}`,
          url: savedFile.uri,
        });
      } else {
        const link = document.createElement('a');
        link.href = base64Image;
        link.download = `Spritedex_CollectorCard_${spriteId}.png`;
        link.click();
      }
    } catch (error) {
      console.error("Export failed:", error);
      alert("Failed to generate Collector Card image. Check console for details.");
    } finally {
      setIsExporting(false);
    }
  };

  useEffect(() => { document.title = "Spritedex"; }, []);

  useEffect(() => {
    if (!user || currentView !== 'comms') return;
    // The limit is now dynamic based on the postLimit state
    // Squad is picked out of the newest posts, so it looks further back than the other tabs.
    const fetchLimit = commsFilter === 'squad' ? Math.max(postLimit, 100) : postLimit;
    const squadUids = new Set(friendsList.map((f) => f.uid || f));
    const q = query(firestoreCollection(db, 'comms_posts'), orderBy('timestamp', 'desc'), limit(fetchLimit));
    const unsubComms = onSnapshot(q, snap => {
      setRawFetchedCount(snap.docs.length); // Track the raw database count
      const allPosts = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      let filteredPosts = allPosts;
      if (commsFilter === 'mine') filteredPosts = allPosts.filter(p => p.authorId === user.uid);
      else if (commsFilter === 'squad') filteredPosts = allPosts.filter(p => squadUids.has(p.authorId));
      else filteredPosts = allPosts.filter(p => p.type === commsFilter);
      setCommsPosts(filteredPosts.filter(post => (post.reports || 0) < 3 || post.authorId === user.uid));
    });
    return () => unsubComms();
  }, [user, currentView, commsFilter, postLimit, friendsList]); // Added postLimit to dependency array

  // --- LISTEN TO REPLIES FOR THE CURRENTLY EXPANDED THREAD ---
  useEffect(() => {
    if (!user || !expandedPostId) {
      setActiveReplies([]);
      return;
    }
    const repliesQuery = query(
      firestoreCollection(db, 'comms_posts', expandedPostId, 'replies'),
      orderBy('timestamp', 'asc')
    );
    const unsubReplies = onSnapshot(repliesQuery, (snap) => {
      setActiveReplies(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return () => unsubReplies();
  }, [user, expandedPostId]);

  useEffect(() => {
    if (!lastRadarSweep) {
      setCanSweepToday(true);
      return;
    }
    const checkCooldown = () => {
      const now = new Date().getTime();
      const nextSweepTime = lastRadarSweep.getTime() + 24 * 60 * 60 * 1000;
      const diff = nextSweepTime - now;

      if (diff <= 0) {
        setCanSweepToday(true);
        setTimeUntilNextSweep("");
      } else {
        setCanSweepToday(false);
        const h = Math.floor((diff / (1000 * 60 * 60)));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeUntilNextSweep(`${h}h ${m}m ${s}s`);
      }
    };
    checkCooldown();
    const interval = setInterval(checkCooldown, 1000);
    return () => clearInterval(interval);
  }, [lastRadarSweep]);

  useEffect(() => {
    const handleBackButton = ({ canGoBack }) => {
      if (petOverlay) { window.dispatchEvent(new Event('spritedex-pet-back')); return; }
      if (showMoreMenu) return setShowMoreMenu(false);
      if (showSettingsModal) return setShowSettingsModal(false);
      if (showBlockedUsersModal) return setShowBlockedUsersModal(false);
      if (showAboutModal) return setShowAboutModal(false);
      if (showNewsModal) return setShowNewsModal(false);
      if (showShopModal) return setShowShopModal(false);
      if (selectedSprite) return setSelectedSprite(null);
      if (showPatchNotes) return setShowPatchNotes(false);
      if (showTransmission) return setShowTransmission(false);
      if (showSpriteSelector) return setShowSpriteSelector(false);
      if (showUnfriendConfirm) return setShowUnfriendConfirm(null);
      if (showResetConfirm) return setShowResetConfirm(false);
      if (showAddFriendInput) return setShowAddFriendInput(false);
      if (showRadarModal) return setShowRadarModal(false);
      if (showCreatePost) return setShowCreatePost(false);
      if (activeViewingFriend) return setActiveViewingFriend(null);
      if (currentView !== 'sprites') return setCurrentView('sprites');
      if (canGoBack) window.history.back();
      else CapApp.minimizeApp(); // listening for Back turns off Android's own "leave the app", so do it here
    };
    const listener = CapApp.addListener('backButton', handleBackButton);
    return () => { listener.then(handle => handle.remove()); };
  }, [petOverlay, showMoreMenu, showSettingsModal, showBlockedUsersModal, showAboutModal, showNewsModal, showShopModal, selectedSprite, showPatchNotes, showTransmission, showSpriteSelector, showUnfriendConfirm, showResetConfirm, showAddFriendInput, showRadarModal, showCreatePost, activeViewingFriend, currentView]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, () => { setIsInitializing(false); });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!user) {
      setCollection({}); setMastery({}); setExtractionTargets([]);
      setProfileData({ bio: '', epicName: '', twitchName: '', tiktokName: '', youtubeName: '', kickName: '', trophies: [null, null, null, null, null], activeAura: null });
      setSpriteId(null); setDesiredSpriteId(''); setFriendsList([]); setPendingRequests([]);
      setSentRequests([]); setRichFriends([]); setActiveViewingFriend(null); setHasCheckedVersion(false);
      setFragments(0); setPetItems([]); setPetLook({}); setLastRadarSweep(null); setSweepStreak(0); setStreakShields(0); setDailyIntel(""); setNewsFeed([]);
      setUnlockedMilestones([]); setReputationVouches([]); setBlockedUsers([]);
      return;
    }

    const setupPushNotifications = async () => {
      try {
        const platform = await CapApp.getInfo();
        if (platform.platform === 'web') return;
        if (!PushNotifications) return;
        let permStatus = await PushNotifications.checkPermissions();
        if (permStatus.receive === 'prompt') permStatus = await PushNotifications.requestPermissions();
        if (permStatus.receive !== 'granted') return;
        await PushNotifications.register();
        PushNotifications.addListener('registration', async (token) => {
          try { if (user?.uid) await updateDoc(doc(db, "users", user.uid), { fcmToken: token.value }); } catch (e) { }
        });
      } catch (e) { }
    };
    setupPushNotifications();

    const userDocRef = doc(db, "users", user.uid);
    const unsubUser = onSnapshot(userDocRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setCollection(data.sprites || {}); setMastery(data.mastery || {});
        setExtractionTargets(data.extractionTargets || []);
        setProfileData(data.profile || { bio: '', epicName: '', twitchName: '', tiktokName: '', youtubeName: '', kickName: '', trophies: [null, null, null, null, null], activeAura: null });
        setFriendsList(data.friends || []); setFragments(data.fragments || 0);
        setPetItems(Array.isArray(data.petItems) ? data.petItems : []); setPetLook(data.petLook || {});
        setLastRadarSweep(data.lastRadarSweep && typeof data.lastRadarSweep.toDate === 'function' ? data.lastRadarSweep.toDate() : null);
        setSweepStreak(data.sweepStreak || 0); setStreakShields(data.streakShields || 0); setDailyIntel(data.dailyIntel || "");
        setUnlockedMilestones(data.unlockedMilestones || []);
        setReputationVouches(data.reputationVouches || []);
        setBlockedUsers(data.blockedUsers || []);
        setHasUnreadReplies(data.hasUnreadReplies || false);

        const now = new Date();
        const todayString = now.toISOString().split('T')[0];
        const updates = {};
        if (!data.creationTime && user.metadata?.creationTime) updates.creationTime = user.metadata.creationTime;
        if (!data.lastActive || data.lastActive.split('T')[0] !== todayString) updates.lastActive = now.toISOString();
        if (Object.keys(updates).length > 0) updateDoc(userDocRef, updates).catch(e => { });

        if (data.spriteId) setSpriteId(data.spriteId); else setIsSettingSpriteId(true);
        if (!hasCheckedVersion && !isSettingSpriteId) {
          const userVersion = data.lastSeenVersion || "v1.0.0";
          if (userVersion !== PATCH_NOTES[0].version) setShowTransmission(true);
          setHasCheckedVersion(true);
        }
      } else { setIsSettingSpriteId(true); }
    });

    const reqsQuery = query(firestoreCollection(db, "friend_requests"), where("receiverId", "==", user.uid));
    const unsubReqs = onSnapshot(reqsQuery, (snapshot) => setPendingRequests(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))));
    const sentReqsQuery = query(firestoreCollection(db, "friend_requests"), where("senderId", "==", user.uid));
    const unsubSentReqs = onSnapshot(sentReqsQuery, (snapshot) => setSentRequests(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))));
    const newsQuery = query(firestoreCollection(db, "news_feed"), orderBy("sortTime", "desc"), limit(20));
    const unsubNews = onSnapshot(newsQuery, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      items.sort((a, b) => (b.sortTime || 0) - (a.sortTime || 0));
      setNewsFeed(items.slice(0, 10));
    });

    return () => { unsubUser(); unsubReqs(); unsubSentReqs(); unsubNews(); };
  }, [user, hasCheckedVersion, isSettingSpriteId]);

  useEffect(() => {
    const fetchRichFriends = async () => {
      if (!friendsList || friendsList.length === 0) return setRichFriends([]);
      const promises = friendsList.map(async (friend) => {
        if (typeof friend === 'string') return null;
        try {
          const docSnap = await getDoc(doc(db, "users", friend.uid));
          if (docSnap.exists()) {
            const data = docSnap.data();
            let tCollected = 0; let tMastered = 0;
            SPRITES_DATABASE.forEach(sprite => {
              tCollected += sprite.variants.filter(v => !isVariantLocked(sprite.id, v) && (data.sprites || {})[sprite.id]?.[v]).length;
              tMastered += sprite.variants.filter(v => !isVariantLocked(sprite.id, v) && (data.mastery || {})[sprite.id]?.[v]).length;
            });
            const cRate = totalPossibleStatic > 0 ? Math.round((tCollected / totalPossibleStatic) * 100) : 0;
            const mRate = totalPossibleStatic > 0 ? Math.round((tMastered / totalPossibleStatic) * 100) : 0;
            return { ...friend, completionRate: cRate, masteryRate: mRate, sprites: data.sprites || {}, profile: data.profile || {}, creationTime: data.creationTime || null, extractionTargets: data.extractionTargets || [], unlockedMilestones: data.unlockedMilestones || [], reputationVouches: data.reputationVouches || [] };
          }
        } catch (e) { }
        return { ...friend, completionRate: 0, masteryRate: 0, sprites: {}, profile: {}, extractionTargets: [] };
      });
      const results = await Promise.all(promises);
      setRichFriends(results.filter(Boolean).sort((a, b) => b.completionRate - a.completionRate));
    };
    fetchRichFriends();
  }, [friendsList, collection]);

  // --- DYNAMIC PROGRESS CALCULATION (SEASON AWARE) ---
  const { totalCollected, totalMastered, completionRate, masteryRate, currentPossibleStatic } = useMemo(() => {
    const activeSprites = seasonFilter === 'All'
      ? SPRITES_DATABASE
      : SPRITES_DATABASE.filter(s => s.season === seasonFilter);

    const possible = activeSprites.reduce((acc, sprite) => acc + sprite.variants.filter(v => !isVariantLocked(sprite.id, v)).length, 0);

    const tCol = activeSprites.reduce((acc, sprite) => acc + sprite.variants.filter(v => !isVariantLocked(sprite.id, v) && (collection[sprite.id] || {})[v]).length, 0);
    const tMast = activeSprites.reduce((acc, sprite) => acc + sprite.variants.filter(v => !isVariantLocked(sprite.id, v) && (mastery[sprite.id] || {})[v]).length, 0);

    const cRate = possible > 0 ? Math.round((tCol / possible) * 100) : 0;
    const mRate = possible > 0 ? Math.round((tMast / possible) * 100) : 0;

    return { totalCollected: tCol, totalMastered: tMast, completionRate: cRate, masteryRate: mRate, currentPossibleStatic: possible };
  }, [collection, mastery, seasonFilter]);

  // --- PERMANENT MILESTONE UNLOCK CHECKER ---
  useEffect(() => {
    if (!user || isInitializing) return;
    const newUnlocks = [];
    MILESTONES.forEach(stone => {
      if (unlockedMilestones.includes(stone.name)) return;
      let isUnlocked = false;
      if (stone.isPercent) {
        const currentRate = stone.type === 'mastery' ? masteryRate : completionRate;
        isUnlocked = currentRate >= stone.count;
      } else {
        isUnlocked = totalMastered >= stone.count;
      }
      if (isUnlocked) newUnlocks.push(stone.name);
    });

    if (newUnlocks.length > 0) {
      const updated = [...unlockedMilestones, ...newUnlocks];
      setUnlockedMilestones(updated);
      updateDoc(doc(db, "users", user.uid), { unlockedMilestones: arrayUnion(...newUnlocks) }).catch(e => { });
    }
  }, [totalMastered, completionRate, masteryRate, unlockedMilestones, user, isInitializing]);

  const playBeep = (freq, type = 'sine', duration = 0.08) => {
    if (!soundEnabled) return;
    try {
      if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();
      const osc = ctx.createOscillator(); const gain = ctx.createGain();
      osc.type = type; osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + duration);
    } catch (e) { }
  };

  const handleSeasonFilterChange = (season) => {
    setSeasonFilter(season);
    localStorage.setItem('spritedex_seasonFilter', season);
  };

  const handleAuth = async (e) => {
    e.preventDefault(); setIsAuthLoading(true); setAuthError("");
    const sanitizedEmail = email.trim().toLowerCase();
    try {
      if (isLoginMode) { await logIn(sanitizedEmail, password); }
      else {
        const userCred = await signUp(sanitizedEmail, password);
        await setDoc(doc(db, "users", userCred.user.uid), { creationTime: new Date().toISOString() }, { merge: true });
      }
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        setAuthError("An account with this email already exists!");
        setIsLoginMode(true);
      } else if (err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') {
        setAuthError("Incorrect email or password.");
      } else if (err.code === 'auth/weak-password') {
        setAuthError("Password must be at least 6 characters long.");
      } else { setAuthError(err.message); }
    } finally { setIsAuthLoading(false); }
  };

  const handleSaveSpriteId = async (e) => {
    e.preventDefault(); setSpriteIdError('');
    if (desiredSpriteId.length < 3) return setSpriteIdError('Sprite ID must be at least 3 characters.');
    if (PROFANITY_LIST.some(word => desiredSpriteId.toLowerCase().includes(word))) return setSpriteIdError('Please choose a more appropriate Sprite ID.');
    try {
      const querySnapshot = await getDocs(query(firestoreCollection(db, "users"), where("spriteId", "==", desiredSpriteId.toLowerCase())));
      if (!querySnapshot.empty) return setSpriteIdError('That Sprite ID is already taken!');
      await setDoc(doc(db, "users", user.uid), { spriteId: desiredSpriteId.toLowerCase(), friends: [], extractionTargets: [], lastSeenVersion: PATCH_NOTES[0].version }, { merge: true });
      setSpriteId(desiredSpriteId.toLowerCase()); setIsSettingSpriteId(false);
    } catch (error) { setSpriteIdError('An error occurred. Try again.'); }
  };

  const handleToggleCheck = (spriteId, variant) => {
    if (isVariantLocked(spriteId, variant)) return;
    const currentVal = collection[spriteId]?.[variant]; const newVal = !currentVal;
    if (newVal) {
      if (variant === 'holofoil' || variant === 'cube' || variant === 'gem' || variant === 'quack' || variant === 'cheatmaster' || variant === 'trickortreat' || variant === 'fortune' || variant === 'cursed' || variant === 'infinite' || variant === 'outoftime') playBeep(1200, 'square', 0.15);
      else if (variant === 'galaxy') playBeep(880, 'triangle', 0.15);
      else if (variant === 'gold') playBeep(659, 'sine', 0.1);
      else if (variant === 'gummy') playBeep(587, 'sine', 0.1);
      else playBeep(440, 'sine', 0.08);
    } else {
      playBeep(220, 'sine', 0.1);
      if (mastery[spriteId]?.[variant]) toggleMastery(spriteId, variant, false);
    }
    setCollection(prev => {
      const updated = { ...prev, [spriteId]: { ...(prev[spriteId] || {}), [variant]: newVal } };
      if (newVal && SPRITES_DATABASE.find(s => s.id === spriteId).variants.filter(v => !isVariantLocked(spriteId, v)).every(v => updated[spriteId][v])) {
        confetti({ particleCount: 80, spread: 80, origin: { y: 0.6 }, colors: ['#00f0ff', '#ffe600', '#ff007f', '#8a2be2', '#38bdf8'] });
        setTimeout(() => confetti.reset(), 3000);
      }
      setDoc(doc(db, "users", user.uid), { sprites: updated }, { merge: true }).catch(e => { });
      return updated;
    });
  };

  const toggleMastery = (spriteId, variant, forceValue = null) => {
    if (isVariantLocked(spriteId, variant)) return;
    setMastery(prev => {
      const newVal = forceValue !== null ? forceValue : !(prev[spriteId] || {})[variant];
      const updated = { ...prev, [spriteId]: { ...(prev[spriteId] || {}), [variant]: newVal } };
      if (newVal) {
        confetti({ particleCount: 120, spread: 90, origin: { y: 0.5 }, colors: ['#FFD700', '#FFA500', '#DAA520', '#FFF8DC'] });
        setTimeout(() => confetti.reset(), 3000); playBeep(1046.50, 'sine', 0.2);
      } else playBeep(220, 'sawtooth', 0.1);
      setDoc(doc(db, "users", user.uid), { mastery: updated }, { merge: true }).catch(e => { });
      return updated;
    });
  };

  const handleDotPressStart = (e, spriteId, variant) => {
    e.stopPropagation();
    // Prevent duplicate timers from mobile touch + mouse events firing simultaneously
    if (dotHoldTimer.current) return;

    setActiveHoldId(`${spriteId}_${variant}`);
    try { Haptics.impact({ style: ImpactStyle.Light }); } catch (err) { }

    dotHoldTimer.current = setTimeout(() => {
      setActiveHoldId(null);
      dotHoldTimer.current = null; // Clear the timer ref after execution
      try { Haptics.impact({ style: ImpactStyle.Heavy }); } catch (err) { }
      if (isMasteryView) toggleMastery(spriteId, variant); else handleToggleCheck(spriteId, variant);
    }, 1200); // Increased to 1.2 seconds to prevent accidental taps
  };

  const handleDotPressEnd = (e) => {
    e.stopPropagation();
    if (dotHoldTimer.current) {
      clearTimeout(dotHoldTimer.current);
      dotHoldTimer.current = null; // Clear the timer ref on cancel
    }
    setActiveHoldId(null);
  };

  const calculateFragmentStats = async () => {
    try {
      // 1. Fetch all users from the database
      const usersQuery = await getDocs(firestoreCollection(db, "users"));

      let usersWithFragments = 0;
      let totalFragments = 0;
      let auraCounts = {};

      // 2. Loop through every user and tally up their fragments and auras
      usersQuery.forEach(doc => {
        const data = doc.data();

        // Count Fragments
        if (data.fragments && data.fragments > 0) {
          usersWithFragments++;
          totalFragments += data.fragments;
        }

        // Count Auras
        if (data.profile && data.profile.purchasedAuras) {
          data.profile.purchasedAuras.forEach(aura => {
            auraCounts[aura] = (auraCounts[aura] || 0) + 1;
          });
        }
      });

      // 3. Calculate the average
      const averageFragments = usersWithFragments > 0 ? Math.round(totalFragments / usersWithFragments) : 0;

      // 4. Format Aura text
      let auraText = "AURAS OWNED:\n";
      if (Object.keys(auraCounts).length === 0) auraText += "None yet!";
      for (const [key, count] of Object.entries(auraCounts)) {
        const auraName = AURA_DICTIONARY[key]?.name || key;
        auraText += `- ${auraName}: ${count}\n`;
      }

      // 5. Show you the results
      alert(`📊 ECONOMY STATS:\n\nPlayers w/ Fragments: ${usersWithFragments}\nTotal Mined: ${totalFragments.toLocaleString()}\nAverage Per Player: ${averageFragments.toLocaleString()}\n\n${auraText}`);

    } catch (error) {
      alert("Failed to fetch stats. Check console for error.");
      console.error(error);
    }
  };

  // Sprite Pet Closet: buy an accessory or room theme with fragments, and choose what the pet wears (id null = take it off).
  // Black Market: titles and Streak Shields. The database checks the price too (firestore.rules).
  const handleTitle = async (title) => {
    const owned = profileData.purchasedTitles || [];
    try {
      if (owned.includes(title.id)) {
        const newProf = { ...profileData, activeTitle: profileData.activeTitle === title.id ? null : title.id };
        await updateDoc(doc(db, "users", user.uid), { profile: newProf });
        setProfileData(newProf); playBeep(880, 'sine', 0.1);
        return;
      }
      if (fragments < title.price) return alert("Not enough fragments!");
      if (!window.confirm(`Purchase the title "${title.name}" for ${title.price.toLocaleString()} Fragments?`)) return;
      const newFrags = fragments - title.price;
      const newProf = { ...profileData, purchasedTitles: [...owned, title.id], activeTitle: title.id };
      await updateDoc(doc(db, "users", user.uid), { fragments: newFrags, profile: newProf });
      setFragments(newFrags); setProfileData(newProf); playBeep(1046.50, 'sine', 0.2);
    } catch { alert("That didn't go through. Please try again."); }
  };

  const handleBuyShield = async () => {
    if (streakShields >= STREAK_SHIELD.max) return;
    if (fragments < STREAK_SHIELD.price) return alert("Not enough fragments!");
    if (!window.confirm(`Purchase a Streak Shield for ${STREAK_SHIELD.price.toLocaleString()} Fragments?`)) return;
    try {
      const newFrags = fragments - STREAK_SHIELD.price;
      await updateDoc(doc(db, "users", user.uid), { fragments: newFrags, streakShields: streakShields + 1 });
      setFragments(newFrags); setStreakShields(streakShields + 1); playBeep(1046.50, 'sine', 0.2);
    } catch { alert("Purchase didn't go through. Please try again."); }
  };

  const handleBuyPetItem = async (item) => {
    if (petItems.includes(item.id)) return;
    if (fragments < item.price) return alert("Not enough fragments!");
    if (!window.confirm(`Purchase ${item.name} for ${item.price.toLocaleString()} Fragments?`)) return;
    try {
      const newFrags = fragments - item.price;
      const newItems = [...petItems, item.id];
      await updateDoc(doc(db, "users", user.uid), { fragments: newFrags, petItems: newItems });
      setFragments(newFrags); setPetItems(newItems); playBeep(1046.50, 'sine', 0.2);
    } catch { alert("The purchase could not be completed. Please try again."); }
  };

  const handleEquipPetItem = async (kind, id) => {
    const next = { ...petLook, [kind]: id };
    try {
      await updateDoc(doc(db, "users", user.uid), { petLook: next });
      setPetLook(next); playBeep(880, 'sine', 0.1);
    } catch { /* the look stays as it was */ }
  };

  const handleAbsoluteReset = () => {
    setCollection({}); setMastery({}); setShowResetConfirm(false);
    setDoc(doc(db, "users", user.uid), { sprites: {}, mastery: {} }, { merge: true });
    playBeep(180, 'sawtooth', 0.3);
  };

  const handleDeleteAccount = async () => {
    const isConfirmed = window.confirm("WARNING: This will permanently delete your account, your Spritedex collection, and all saved progress. This action cannot be undone. Are you absolutely sure?");
    if (isConfirmed) {
      try {
        // Firebase only deletes a login that signed in recently (about 5 minutes). Find that out BEFORE deleting
        // any data, so a refusal can never leave a login whose profile and pet are already gone.
        const { authTime } = await auth.currentUser.getIdTokenResult();
        if (Date.now() - new Date(authTime).getTime() > 4 * 60 * 1000) {
          alert("For security reasons, you must log out and log back in before deleting your account.");
          return;
        }
        try { await deleteDoc(doc(db, "pets", user.uid)); } catch (e) { /* the pet is optional, never block account deletion */ }
        await deleteDoc(doc(db, "users", user.uid));
        await deleteUser(auth.currentUser);
        setShowSettingsModal(false);
        alert("Your account has been successfully deleted.");
      } catch (error) {
        if (error.code === 'auth/requires-recent-login') alert("For security reasons, you must log out and log back in before deleting your account.");
        else alert("Failed to delete account: " + error.message);
      }
    }
  };

  const handlePasswordReset = () => {
    if (!email) return alert("Please enter your email address in the field above first.");
    sendPasswordResetEmail(auth, email).then(() => { setResetSent(true); setTimeout(() => setResetSent(false), 6000); }).catch((e) => alert(e.message));
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault(); if (!feedbackText.trim()) return;
    setFeedbackStatus('submitting');
    try {
      await addDoc(firestoreCollection(db, "mail"), { to: "prosyncts@gmail.com", message: { subject: "Spritedex App Support", text: `Sprite ID: ${spriteId || "User"}\n\nMessage:\n${feedbackText}` } });
      setFeedbackStatus('success'); setFeedbackText(''); setTimeout(() => setFeedbackStatus('idle'), 3000);
    } catch (error) { setFeedbackStatus('error'); setTimeout(() => setFeedbackStatus('idle'), 3000); }
  };

  const handleSearchFriend = async () => {
    const wantedId = friendSearchQuery.trim().toLowerCase();
    if (!wantedId || wantedId === spriteId) return;
    setFriendSearchStatus('searching');
    try {
      const q = query(firestoreCollection(db, "users"), where("spriteId", "==", wantedId));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) { setFriendSearchResult({ id: querySnapshot.docs[0].id, ...querySnapshot.docs[0].data() }); setFriendSearchStatus('found'); } else { setFriendSearchResult(null); setFriendSearchStatus('not-found'); }
    } catch (e) { setFriendSearchStatus('error'); }
  };

  const handleSendFriendRequest = async () => {
    if (!friendSearchResult) return;
    try {
      await setDoc(doc(db, "friend_requests", `${user.uid}_${friendSearchResult.id}`), { senderId: user.uid, senderSpriteId: spriteId, receiverId: friendSearchResult.id, receiverSpriteId: friendSearchResult.spriteId, status: 'pending', timestamp: new Date() });
      alert('Friend request sent!'); setFriendSearchResult(null); setFriendSearchQuery(''); setFriendSearchStatus(''); setShowAddFriendInput(false);
    } catch (e) { }
  };

  const acceptFriendRequest = async (req) => {
    try { await updateDoc(doc(db, "users", user.uid), { friends: arrayUnion({ uid: req.senderId, spriteId: req.senderSpriteId }) }); } catch (e) { }
    try { await updateDoc(doc(db, "users", req.senderId), { friends: arrayUnion({ uid: user.uid, spriteId: spriteId }) }); } catch (e) { }
    try { await deleteDoc(doc(db, "friend_requests", req.id)); playBeep(880, 'sine', 0.1); } catch (e) { }
  };

  const cancelFriendRequest = async (reqId) => { try { await deleteDoc(doc(db, "friend_requests", reqId)); playBeep(220, 'sawtooth', 0.1); } catch (e) { } };

  const handleUnfriendExecution = async () => {
    if (!showUnfriendConfirm) return;
    const targetUid = showUnfriendConfirm.uid; const targetSpriteId = showUnfriendConfirm.spriteId;
    setShowUnfriendConfirm(null);
    try { await updateDoc(doc(db, "users", user.uid), { friends: arrayRemove({ uid: targetUid, spriteId: targetSpriteId }) }); playBeep(220, 'sawtooth', 0.15); } catch (e) { }
    try { await updateDoc(doc(db, "users", targetUid), { friends: arrayRemove({ uid: user.uid, spriteId: spriteId }) }); } catch (e) { }
  };

  const inspectFriendLibrary = async (friendObj) => {
    try {
      const docSnap = await getDoc(doc(db, "users", friendObj.uid));
      if (docSnap.exists()) {
        const data = docSnap.data();
        let tCollected = 0; let tMastered = 0;
        SPRITES_DATABASE.forEach(s => {
          tCollected += s.variants.filter(v => !isVariantLocked(s.id, v) && (data.sprites || {})[s.id]?.[v]).length;
          tMastered += s.variants.filter(v => !isVariantLocked(s.id, v) && (data.mastery || {})[s.id]?.[v]).length;
        });
        const cRate = totalPossibleStatic > 0 ? Math.round((tCollected / totalPossibleStatic) * 100) : 0;
        const mRate = totalPossibleStatic > 0 ? Math.round((tMastered / totalPossibleStatic) * 100) : 0;

        setActiveViewingFriend({
          uid: friendObj.uid,
          spriteId: friendObj.spriteId, completionRate: cRate, masteryRate: mRate, sprites: data.sprites || {}, mastery: data.mastery || {},
          extractionTargets: data.extractionTargets || [], profile: data.profile || { bio: '', epicName: '', twitchName: '', tiktokName: '', youtubeName: '', kickName: '', trophies: [null, null, null, null, null], activeAura: null }, creationTime: data.creationTime || null,
          unlockedMilestones: data.unlockedMilestones || [], reputationVouches: data.reputationVouches || [],
          friends: data.friends || []
        });
        setFSearchQuery(''); setFRarityFilter('All'); setFVariantFilter('All'); setFStatusFilter('All'); setFSortBy('A-Z'); setFSeasonFilter('All'); setShowFFilters(false);
      }
    } catch (e) { }
  };

  const handlePostSubmit = async () => {
    if (isSubmittingPost) return;
    if (!postText.trim() && postType === 'general') return;
    if (postType === 'trade' && !postLookingFor && !postOffering) return alert("Trade posts must include at least one Sprite you are looking for or offering.");
    if (PROFANITY_LIST.some(word => postText.toLowerCase().includes(word))) return alert("Transmission blocked: Please keep comms PG-13.");

    // Prevent duplicate copy-paste transmissions from the same user
    const normalizedNew = postText.trim().toLowerCase();
    const existingDuplicate = commsPosts.find(p =>
      p.authorId === user.uid &&
      p.text?.trim().toLowerCase() === normalizedNew &&
      p.lookingFor === (postLookingFor || null) &&
      p.offering === (postOffering || null)
    );

    if (existingDuplicate && !editingPostId) {
      return alert("Duplicate transmission: You already have this exact transmission active on the board.");
    }

    setIsSubmittingPost(true);

    try {
      if (editingPostId) {
        await updateDoc(doc(db, 'comms_posts', editingPostId), {
          text: postText.trim(),
          type: postType,
          lookingFor: postLookingFor,
          offering: postOffering,
          authorAvatar: profileData.trophies?.[0] || null,
          authorAura: profileData.activeAura || null,
          authorTitle: profileData.activeTitle || null
        });
      } else {
        await addDoc(firestoreCollection(db, 'comms_posts'), {
          authorId: user.uid,
          authorSpriteId: spriteId,
          text: postText.trim(),
          type: postType,
          lookingFor: postLookingFor,
          offering: postOffering,
          timestamp: serverTimestamp(),
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Auto-delete after 7 days
          reports: 0,
          likes: [],
          authorAvatar: profileData.trophies?.[0] || null,
          authorAura: profileData.activeAura || null,
          authorTitle: profileData.activeTitle || null
        });
      }

      setShowCreatePost(false);
      setPostText("");
      setPostLookingFor(null);
      setPostOffering(null);
      setEditingPostId(null);
      playBeep(880, 'square', 0.1);
    } catch (e) {
      alert("Failed to send transmission.");
    } finally {
      setIsSubmittingPost(false);
    }
  };

  const handleDeletePost = async (postId) => {
    const isConfirmed = window.confirm("Permanently delete this transmission?");
    if (isConfirmed) {
      try { await deleteDoc(doc(db, 'comms_posts', postId)); playBeep(200, 'sawtooth', 0.1); } catch (error) { alert("Failed to delete transmission. Please try again."); } finally { setActiveMenuId(null); }
    } else { setActiveMenuId(null); }
  };

  const handleEditPost = (post) => {
    setPostType(post.type); setPostText(post.text); setPostLookingFor(post.lookingFor || null); setPostOffering(post.offering || null);
    setEditingPostId(post.id); setShowCreatePost(true); setActiveMenuId(null);
  };

  const handleReportPost = async (postId) => {
    try { await updateDoc(doc(db, 'comms_posts', postId), { reports: increment(1) }); alert("Transmission flagged for review by Command."); setActiveMenuId(null); } catch (error) { }
  };

  const handleBlockUser = async (targetUid, targetSpriteId) => {
    const isConfirmed = window.confirm(`Block @${targetSpriteId}? You will no longer see their transmissions or replies.`);
    if (!isConfirmed) return;

    try {
      const blockData = { uid: targetUid, spriteId: targetSpriteId };
      setBlockedUsers(prev => [...prev, blockData]);
      await updateDoc(doc(db, "users", user.uid), { blockedUsers: arrayUnion(blockData) });
      await addDoc(firestoreCollection(db, "mail"), {
        to: "prosyncts@gmail.com",
        message: {
          subject: "⚠️ System Alert: User Blocked",
          text: `User ${spriteId} (${user.uid}) just blocked ${targetSpriteId} (${targetUid}). Please review the blocked account's recent transmissions for abusive content.`
        }
      });
      alert(`Transmission severed. @${targetSpriteId} has been blocked.`);
      setActiveMenuId(null);
      playBeep(200, 'sawtooth', 0.1);
    } catch (e) {
      console.error(e);
      alert("Error executing block.");
    }
  };

  const handleUnblockUser = async (blockObj) => {
    try {
      setBlockedUsers(prev => prev.filter(u => (u.uid || u) !== (blockObj.uid || blockObj)));
      await updateDoc(doc(db, "users", user.uid), { blockedUsers: arrayRemove(blockObj) });
      playBeep(440, 'sine', 0.1);
    } catch (e) {
      console.error(e);
      alert("Error unblocking user.");
    }
  };
  const handleToggleLike = async (postId, currentLikes = []) => {
    const isLiked = currentLikes.includes(user.uid);
    try {
      if (isLiked) playBeep(220, 'sine', 0.05); else playBeep(880, 'triangle', 0.1);
      await updateDoc(doc(db, 'comms_posts', postId), { likes: isLiked ? arrayRemove(user.uid) : arrayUnion(user.uid) });
    } catch (error) { }
  };

  const handleReplySubmit = async (postId, postAuthorId) => {
    if (!replyText.trim() || isSubmittingReply) return;
    if (PROFANITY_LIST.some(word => replyText.toLowerCase().includes(word))) {
      return alert("Transmission blocked: Please keep comms PG-13.");
    }

    setIsSubmittingReply(true);
    try {
      await addDoc(firestoreCollection(db, 'comms_posts', postId, 'replies'), {
        authorId: user.uid,
        authorSpriteId: spriteId,
        text: replyText.trim(),
        timestamp: serverTimestamp(),
        authorAvatar: profileData.trophies?.[0] || null,
        authorAura: profileData.activeAura || null,
          authorTitle: profileData.activeTitle || null
      });

      await updateDoc(doc(db, 'comms_posts', postId), {
        replyCount: increment(1)
      });

      if (postAuthorId && postAuthorId !== user.uid) {
        await updateDoc(doc(db, "users", postAuthorId), { hasUnreadReplies: true });
      }

      // --- @MENTION SYSTEM ---
      const mentionedUsernames = [...new Set(replyText.match(/@([a-zA-Z0-9]+)/g)?.map(m => m.slice(1).toLowerCase()) || [])];
      for (const username of mentionedUsernames) {
        if (username === spriteId?.toLowerCase()) continue; // Don't notify yourself
        try {
          const userQuery = query(firestoreCollection(db, "users"), where("spriteId", "==", username));
          const querySnapshot = await getDocs(userQuery);
          if (!querySnapshot.empty) {
            await updateDoc(doc(db, "users", querySnapshot.docs[0].id), { hasUnreadReplies: true });
          }
        } catch (mentionErr) { console.error("Mention failed:", mentionErr); }
      }

      setReplyText("");
      playBeep(880, 'square', 0.1);
    } catch (e) {
      alert("Failed to post reply.");
    } finally {
      setIsSubmittingReply(false);
    }
  };

  const handleDeleteReply = async (postId, replyId) => {
    const isConfirmed = window.confirm("Delete this reply?");
    if (!isConfirmed) return;
    try {
      await deleteDoc(doc(db, 'comms_posts', postId, 'replies', replyId));
      await updateDoc(doc(db, 'comms_posts', postId), {
        replyCount: increment(-1)
      });
      playBeep(200, 'sawtooth', 0.1);
    } catch (e) {
      alert("Failed to delete reply.");
    }
  };

  const handleQuickAddFriend = async (targetUid, targetSpriteId) => {
    try {
      await setDoc(doc(db, "friend_requests", `${user.uid}_${targetUid}`), { senderId: user.uid, senderSpriteId: spriteId, receiverId: targetUid, receiverSpriteId: targetSpriteId, status: 'pending', timestamp: new Date() });
      playBeep(659, 'sine', 0.1); alert(`Friend request sent to @${targetSpriteId}!`);
    } catch (e) { }
  };

  // --- TRADER VOUCH FUNCTION ---
  const handleVouch = async () => {
    if (!activeViewingFriend || activeViewingFriend.uid === user.uid) return;
    if (activeViewingFriend.reputationVouches?.includes(user.uid)) return;
    try {
      await updateDoc(doc(db, "users", activeViewingFriend.uid), {
        reputationVouches: arrayUnion(user.uid)
      });
      setActiveViewingFriend(prev => ({
        ...prev,
        reputationVouches: [...(prev.reputationVouches || []), user.uid]
      }));
      playBeep(880, 'sine', 0.1);
    } catch (e) { console.error("Error vouching:", e); }
  };

  const handleSpriteSelect = async (selectedId, variant) => {
    if (selectorContext === 'extraction') {
      const newTargets = [...extractionTargets]; newTargets[targetSlotIndex] = `${selectedId}_${variant}`;
      setExtractionTargets(newTargets); setShowSpriteSelector(false);
      await updateDoc(doc(db, "users", user.uid), { extractionTargets: newTargets });
    } else if (selectorContext === 'trophy') {
      const newTrophies = [...(profileData.trophies || [null, null, null, null, null])]; newTrophies[trophySlotIndex] = `${selectedId}_${variant}`;
      setProfileData({ ...profileData, trophies: newTrophies }); setShowSpriteSelector(false);
    } else if (selectorContext === 'commsLooking') {
      setPostLookingFor(`${selectedId}_${variant}`); setShowSpriteSelector(false);
    } else if (selectorContext === 'commsOffering') {
      setPostOffering(`${selectedId}_${variant}`); setShowSpriteSelector(false);
    }
  };

  const handleRemoveTarget = async (index, e) => {
    e.stopPropagation(); const newTargets = [...extractionTargets]; newTargets.splice(index, 1); setExtractionTargets(newTargets);
    await updateDoc(doc(db, "users", user.uid), { extractionTargets: newTargets });
  };

  const handleRemoveTrophy = (index, e) => {
    e.stopPropagation(); const newTrophies = [...(profileData.trophies || [null, null, null, null, null])];
    newTrophies[index] = null; setProfileData({ ...profileData, trophies: newTrophies });
  };

  const handleSaveProfile = async () => {
    setIsEditingProfile(false);
    try { await updateDoc(doc(db, "users", user.uid), { profile: profileData }); playBeep(880, 'sine', 0.1); } catch (e) { }
  };

  const scheduleStreakReminder = async (currentStreak) => {
    if (Capacitor.getPlatform() === 'web') return;
    try {
      let permStatus = await LocalNotifications.checkPermissions();
      if (permStatus.display === 'prompt') permStatus = await LocalNotifications.requestPermissions();
      if (permStatus.display !== 'granted') return;
      await LocalNotifications.cancel({ notifications: [{ id: 1001 }] });
      const triggerDate = new Date(Date.now() + 24 * 60 * 60 * 1000);
      await LocalNotifications.schedule({
        notifications: [{ title: "⚠️ Streak at Risk!", body: `Your Daily Radar is fully charged. Sweep now to protect your ${currentStreak}-Day Streak!`, id: 1001, schedule: { at: triggerDate, allowWhileIdle: true } }]
      });
    } catch (e) { }
  };

  const startHold = () => {
    if (!canSweepToday || isSweeping) return;
    setHoldProgress(0);
    const duration = 2000; const interval = 50; const step = (interval / duration) * 100; let currentProgress = 0;
    try { Haptics.impact({ style: ImpactStyle.Light }); } catch (e) { }
    holdTimerRef.current = setInterval(() => {
      currentProgress += step;
      if (currentProgress >= 100) {
        currentProgress = 100; clearInterval(holdTimerRef.current); setHoldProgress(100); initiateRadarSweep();
      } else {
        setHoldProgress(currentProgress);
        if (Math.round(currentProgress) % 15 === 0) { try { Haptics.impact({ style: ImpactStyle.Light }); } catch (e) { } }
      }
    }, interval);
  };

  const endHold = () => {
    if (holdTimerRef.current) clearInterval(holdTimerRef.current);
    if (holdProgress < 100 && !isSweeping) setHoldProgress(0);
  };

  const initiateRadarSweep = async () => {
    if (!user) return;
    setIsSweeping(true); setSweepResult("");
    try { await Haptics.impact({ style: ImpactStyle.Heavy }); } catch (e) { }
    let newFact = "Signal lost. No intel recovered.";
    try {
      const intelDoc = await getDoc(doc(db, "system", "daily_intel"));
      if (intelDoc.exists() && intelDoc.data().facts?.length > 0) {
        const facts = intelDoc.data().facts; newFact = facts[Math.floor(Math.random() * facts.length)];
      }
    } catch (e) { }

    const userRef = doc(db, 'users', user.uid);
    try {
      const txResult = await runTransaction(db, async (transaction) => {
        const userDoc = await transaction.get(userRef);
        if (!userDoc.exists()) throw "User document does not exist!";
        const data = userDoc.data();
        const lastSweepData = data.lastRadarSweep;
        const lastSweep = lastSweepData && typeof lastSweepData.toDate === 'function' ? lastSweepData.toDate() : null;
        const now = new Date();
        if (lastSweep && (now.getTime() - lastSweep.getTime() < 24 * 60 * 60 * 1000)) throw "Sweep already on 24h cooldown.";

        const shields = data.streakShields || 0;
        const { streak: currentStreak, shieldsUsed } = nextStreak({ lastSweep, now, streak: data.sweepStreak || 0, shields });

        const roll = Math.random() * 100;
        let payout = 125; let sweepMessage = "Sweep Complete. Recovered 125 Fragments.";
        if (roll > 80 && roll <= 95) { payout = 300; sweepMessage = "Deep Sweep! Recovered 300 Fragments."; }
        else if (roll > 95) { payout = 600; sweepMessage = "Anomaly Detected! Recovered 600 Fragments."; }

        const currentFragments = data.fragments || 0;
        if (shieldsUsed) sweepMessage += ` ${shieldsUsed === 1 ? 'A Streak Shield' : 'Two Streak Shields'} saved your streak.`;
        transaction.update(userRef, { fragments: currentFragments + payout, lastRadarSweep: serverTimestamp(), sweepStreak: currentStreak, dailyIntel: newFact, ...(shieldsUsed ? { streakShields: shields - shieldsUsed } : {}) });
        return { currentStreak, sweepMessage };
      });
      setSweepResult(txResult.sweepMessage); playBeep(880, 'square', 0.2); scheduleStreakReminder(txResult.currentStreak);
    } catch (error) {
      setSweepResult(typeof error === 'string' ? error : "Sweep failed. Try again.");
    } finally {
      setTimeout(() => { setIsSweeping(false); setHoldProgress(0); setTimeout(() => setSweepResult(""), 4000); }, 2000);
    }
  };

  const isMutualMatch = (friendObj) => {
    return extractionTargets.some(target => target && (friendObj.sprites || {})[target.split('_')[0]]?.[target.split('_')[1]] === true) && (friendObj.extractionTargets || []).some(target => target && collection[target.split('_')[0]]?.[target.split('_')[1]] === true);
  };

  const renderTargetSlot = (targetKey, index) => {
    if (!targetKey) return (<button key={index} onClick={() => { setSelectorContext('extraction'); setTargetSlotIndex(index); setShowSpriteSelector(true); }} className="flex-1 h-12 border border-dashed border-slate-700 rounded-xl flex items-center justify-center bg-black/40 hover:bg-black/60 transition-colors"><Plus className="w-5 h-5 text-slate-600" /></button>);
    const sprite = SPRITES_DATABASE.find(s => s.id === targetKey.split('_')[0]);
    const v = targetKey.split('_')[1];
    return (
      <div key={index} className="flex-1 h-12 border border-cyan-500/50 shadow-[0_0_14px_rgba(34,211,238,0.22)] rounded-xl bg-cyan-950/30 relative flex flex-col items-center justify-center overflow-hidden">
        <button onClick={(e) => handleRemoveTarget(index, e)} className="absolute top-0.5 right-0.5 bg-black/80 rounded-full p-0.5 text-slate-400 hover:text-white z-20"><X className="w-2.5 h-2.5" /></button>
        <img src={sprite?.images[v]} className="w-6 h-6 object-contain z-10" alt="" />
        <span className={`text-[10px] sm:text-[10px] font-semibold mt-0.5 z-10 ${VARIANT_INFO[v]?.color}`}>{label(v)}</span>
      </div>
    );
  };

  const renderTrophySlot = (targetKey, index, isSelf, isEditing, userMasteryData) => {
    if (!targetKey) {
      if (isEditing) return (<button key={index} onClick={() => { setSelectorContext('trophy'); setTrophySlotIndex(index); setShowSpriteSelector(true); }} className="flex-1 aspect-square border border-dashed border-slate-700 rounded-xl flex items-center justify-center bg-black/40 hover:bg-black/60 transition-colors"><Plus className="w-5 h-5 text-slate-600" /></button>);
      return (<div key={index} className="flex-1 aspect-square border border-dashed border-slate-800/50 rounded-xl flex items-center justify-center bg-black/20 opacity-50"><Eye className="w-4 h-4 text-slate-700" /></div>);
    }
    const spriteId = targetKey.split('_')[0]; const v = targetKey.split('_')[1];
    const sprite = SPRITES_DATABASE.find(s => s.id === spriteId);
    const isMastered = userMasteryData[spriteId]?.[v];

    return (
      <div key={index} className={`flex-1 aspect-square border ${isMastered ? 'border-yellow-500 shadow-[0_0_14px_rgba(250,204,21,0.22)] bg-yellow-950/20' : 'border-slate-700 bg-slate-900/50'} rounded-xl relative flex flex-col items-center justify-center overflow-hidden`}>
        {isEditing && <button onClick={(e) => handleRemoveTrophy(index, e)} className="absolute top-1 right-1 bg-black/80 rounded-full p-0.5 text-slate-400 hover:text-white z-20"><X className="w-3 h-3" /></button>}
        {isMastered && <Crown className="absolute top-1 left-1 w-3.5 h-3.5 text-yellow-400 z-20" />}
        <img src={sprite?.images[v]} className="w-10 h-10 sm:w-12 sm:h-12 object-contain z-10" alt="" />
        <span className={`text-[10px] sm:text-[11px] font-semibold mt-1 z-10 ${VARIANT_INFO[v]?.color}`}>{label(v)}</span>
      </div>
    );
  };

  const handleAcknowledgeTransmission = async () => { setShowTransmission(false); if (user) { try { await setDoc(doc(db, "users", user.uid), { lastSeenVersion: PATCH_NOTES[0].version }, { merge: true }); } catch (err) { } } };

  const isMasteryView = currentView === 'mastery';
  // The Sprites and Mastery tabs have different status chips, so a status saved on the other tab counts as "All".
  const statusFilter = statusForTab(savedStatusFilter, isMasteryView);
  const displayVariantKey = variantFilter === 'All' ? 'All' : variantFilter.replace(/\s+/g, '').toLowerCase();

  const filteredSprites = useMemo(() => {
    return [...SPRITES_DATABASE].filter(sprite => {
      const matchesSearch = sprite.name.toLowerCase().includes(searchQuery.trim().toLowerCase());
      const matchesRarity = rarityFilter === 'All' || sprite.rarity === rarityFilter;
      const matchesVariant = variantFilter === 'All' || sprite.variants.includes(displayVariantKey);
      const matchesSeason = seasonFilter === 'All' || sprite.season === seasonFilter;
      let matchesStatus = true;
      if (statusFilter !== 'All') {
        if (isMasteryView) matchesStatus = statusFilter === 'Mastered' ? (variantFilter === 'All' ? sprite.variants.some(v => mastery[sprite.id]?.[v] === true) : mastery[sprite.id]?.[displayVariantKey] === true) : (variantFilter === 'All' ? sprite.variants.some(v => collection[sprite.id]?.[v] === true && !mastery[sprite.id]?.[v]) : (collection[sprite.id]?.[displayVariantKey] === true && !mastery[sprite.id]?.[displayVariantKey]));
        else matchesStatus = statusFilter === 'Collected' ? (variantFilter === 'All' ? sprite.variants.some(v => collection[sprite.id]?.[v] === true) : collection[sprite.id]?.[displayVariantKey] === true) : (variantFilter === 'All' ? sprite.variants.some(v => !collection[sprite.id]?.[v]) : (sprite.variants.includes(displayVariantKey) && !collection[sprite.id]?.[displayVariantKey]));
      }
      if (isMasteryView && statusFilter === 'All') return matchesSearch && matchesRarity && matchesVariant && matchesSeason && matchesStatus && (variantFilter === 'All' ? sprite.variants.some(v => (collection[sprite.id] || {})[v] === true) : (collection[sprite.id] || {})[displayVariantKey] === true);
      return matchesSearch && matchesRarity && matchesVariant && matchesSeason && matchesStatus;
    }).sort((a, b) => {
      if (sortBy === 'A-Z') return a.name.localeCompare(b.name);
      if (sortBy === 'Z-A') return b.name.localeCompare(a.name);
      if (sortBy === 'Rarity (High to Low)') return RARITY_WEIGHT[b.rarity] - RARITY_WEIGHT[a.rarity] || a.name.localeCompare(b.name);
      if (sortBy === 'Rarity (Low to High)') return RARITY_WEIGHT[a.rarity] - RARITY_WEIGHT[b.rarity] || a.name.localeCompare(b.name);
      return a.name.localeCompare(b.name);
    });
  }, [searchQuery, rarityFilter, variantFilter, statusFilter, seasonFilter, sortBy, isMasteryView, displayVariantKey, collection, mastery]);

  const filteredFriendSprites = useMemo(() => {
    return [...SPRITES_DATABASE].filter(sprite => {
      if (!activeViewingFriend) return false;
      const matchesSearch = sprite.name.toLowerCase().includes(fSearchQuery.trim().toLowerCase());
      const matchesRarity = fRarityFilter === 'All' || sprite.rarity === fRarityFilter;
      const matchesVariant = fVariantFilter === 'All' || sprite.variants.includes(fVariantFilter === 'All' ? 'base' : fVariantFilter.replace(/\s+/g, '').toLowerCase());
      const matchesSeason = fSeasonFilter === 'All' || sprite.season === fSeasonFilter;

      let matchesStatus = true;
      if (fStatusFilter !== 'All') {
        const displayV = fVariantFilter === 'All' ? 'All' : fVariantFilter.replace(/\s+/g, '').toLowerCase();
        const friendStatus = activeViewingFriend.sprites[sprite.id] || {};
        const friendMastery = activeViewingFriend.mastery[sprite.id] || {};

        if (fStatusFilter === 'Mastered') {
          matchesStatus = displayV === 'All' ? sprite.variants.some(v => friendMastery[v]) : friendMastery[displayV];
        } else if (fStatusFilter === 'Collected') {
          matchesStatus = displayV === 'All' ? sprite.variants.some(v => friendStatus[v]) : friendStatus[displayV];
        } else if (fStatusFilter === 'Missing') {
          matchesStatus = displayV === 'All' ? sprite.variants.some(v => !friendStatus[v]) : (sprite.variants.includes(displayV) && !friendStatus[displayV]);
        } else if (fStatusFilter === 'I Need') {
          matchesStatus = displayV === 'All' ? sprite.variants.some(v => friendStatus[v] && !collection[sprite.id]?.[v]) : (friendStatus[displayV] && !collection[sprite.id]?.[displayV]);
        } else if (fStatusFilter === 'They Need') {
          matchesStatus = displayV === 'All' ? sprite.variants.some(v => collection[sprite.id]?.[v] && !friendStatus[v]) : (collection[sprite.id]?.[displayV] && !friendStatus[displayV]);
        }
      }
      return matchesSearch && matchesRarity && matchesVariant && matchesSeason && matchesStatus;
    }).sort((a, b) => {
      if (fSortBy === 'A-Z') return a.name.localeCompare(b.name);
      if (fSortBy === 'Z-A') return b.name.localeCompare(a.name);
      if (fSortBy === 'Rarity (High to Low)') return RARITY_WEIGHT[b.rarity] - RARITY_WEIGHT[a.rarity] || a.name.localeCompare(b.name);
      if (fSortBy === 'Rarity (Low to High)') return RARITY_WEIGHT[a.rarity] - RARITY_WEIGHT[b.rarity] || a.name.localeCompare(b.name);
      return a.name.localeCompare(b.name);
    });
  }, [activeViewingFriend, fSearchQuery, fRarityFilter, fVariantFilter, fStatusFilter, fSeasonFilter, fSortBy, collection]);

  const filteredSquad = useMemo(() => {
    return richFriends.filter(f =>
      (f.spriteId || '').toLowerCase().includes(squadSearchQuery.trim().toLowerCase())
    ).sort((a, b) => {
      if (b.completionRate !== a.completionRate) return b.completionRate - a.completionRate;
      if (b.masteryRate !== a.masteryRate) return (b.masteryRate || 0) - (a.masteryRate || 0);
      return (a.spriteId || '').localeCompare(b.spriteId || '');
    });
  }, [richFriends, squadSearchQuery]);

  const displayedComms = useMemo(() => {
    return commsPosts.filter(post => {
      if (blockedUsers.some(b => (b.uid || b) === post.authorId)) return false;
      if (commsFilter !== 'trade' || !showPerfectOnly) return true;
      const isOwnPost = user && post.authorId === user.uid;

      if (post.type === 'trade' && post.lookingFor && post.offering && !isOwnPost) {
        const lfId = post.lookingFor.split('_')[0];
        const lfVar = post.lookingFor.split('_')[1];
        const offId = post.offering.split('_')[0];
        const offVar = post.offering.split('_')[1];

        return collection[lfId]?.[lfVar] === true && !collection[offId]?.[offVar];
      }
      return false;
    });
  }, [commsPosts, blockedUsers, commsFilter, showPerfectOnly, collection, user]);

  const formatJoinDate = (timestamp) => {
    if (!timestamp) return 'Unknown';
    const d = new Date(timestamp);
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const getVariantModifierText = (variant) => {
    switch (variant) {
      case 'cheatmaster': return "Button mash! All inputs are correct when entering cheat codes found in the world.";
      case 'gold': return "Gain 3x bonus XP from eliminations.";
      case 'gummy': return "Gain 20% more Sprite Dust upon extraction.";
      case 'galaxy': return "Gain 30% more Ammo whenever picked up in the world.";
      case 'holofoil': return "5% chance for your squad to find rare Sprite Variants from looting chests.";
      case 'loothacker': return "Increases chances of spawning items from your Loot Hacks.";
      case 'bountyhunter': return "Chance to find sprites when eliminating opponents. Only gains sprite XP from eliminations, unless sprite has special XP rules.";
      case 'cube': return "• Triggers Overdrive while you are caught in the Storm.";
      case 'gem': return "Take 30% less Fall damage";
      case 'quack': return "Gives 50% Sprite XP earned to all other Sprites in your inventory";
      case 'trickortreat': return "Chance to find candy when opening containers.";
      case 'fortune': return "Reveals nearby Chests.";
      case 'cursed': return "Gives you a special bonus!";
      case 'infinite':
      case 'outoftime': return "While in Infinite POIs, passively gain Sprite Dust every few seconds.";
      default: return null;
    }
  };

  const renderProfileCard = (id, profData, userCollection, userMastery, joinTime, isSelf, repVouches, uid, unlockedArray = []) => {
    // 1. Determine active filter state (Self vs Friend)
    const currentFilter = isSelf ? profileSeasonFilter : fProfileSeasonFilter;
    const setCurrentFilter = isSelf ? setProfileSeasonFilter : setFProfileSeasonFilter;

    // Edit mode only ever applies to your own card. The edit controls write to YOUR profile, so they must never
    // appear while you are looking at someone else's.
    const isEditing = isSelf && isEditingProfile;

    // 2. Dynamically calculate stats based on the selected Profile Filter
    const activeSprites = currentFilter === 'All' ? SPRITES_DATABASE : SPRITES_DATABASE.filter(s => s.season === currentFilter);
    const possible = activeSprites.reduce((acc, sprite) => acc + sprite.variants.filter(v => !isVariantLocked(sprite.id, v)).length, 0);
    const tCol = activeSprites.reduce((acc, sprite) => acc + sprite.variants.filter(v => !isVariantLocked(sprite.id, v) && (userCollection[sprite.id] || {})[v]).length, 0);
    const tMast = activeSprites.reduce((acc, sprite) => acc + sprite.variants.filter(v => !isVariantLocked(sprite.id, v) && (userMastery[sprite.id] || {})[v]).length, 0);
    const colRate = possible > 0 ? Math.round((tCol / possible) * 100) : 0;
    const mastRate = possible > 0 ? Math.round((tMast / possible) * 100) : 0;

    // 3. Keep Global Stats strictly for unlocking Milestones (Milestones require entire vault completion)
    const globalCol = SPRITES_DATABASE.reduce((acc, sprite) => acc + sprite.variants.filter(v => !isVariantLocked(sprite.id, v) && (userCollection[sprite.id] || {})[v]).length, 0);
    const globalMast = SPRITES_DATABASE.reduce((acc, sprite) => acc + sprite.variants.filter(v => !isVariantLocked(sprite.id, v) && (userMastery[sprite.id] || {})[v]).length, 0);

    const unlockedBg = getUnlockedMilestone(Math.round((globalCol / totalPossibleStatic) * 100), Math.round((globalMast / totalPossibleStatic) * 100), unlockedArray);
    const auraDef = profData.activeAura ? AURA_DICTIONARY[profData.activeAura] : null;

    const bgClass = auraDef ? auraDef.profileBg : (unlockedBg ? unlockedBg.bg : "bg-slate-900 border-slate-800");
    const glowClass = auraDef ? auraDef.profileGlow : (unlockedBg ? unlockedBg.glow : "");

    // 4. Generate Avatar from #1 Trophy Case Slot
    const mainAvatar = profData.trophies?.[0];
    const avatarImg = mainAvatar ? SPRITES_DATABASE.find(s => s.id === mainAvatar.split('_')[0])?.images[mainAvatar.split('_')[1]] : null;

    return (
      <div id={isSelf ? "export-collector-card" : undefined} className="relative mt-2 mb-6">
        {(unlockedBg || auraDef) && !auraDef?.isAnimated && (<div className={`absolute inset-0 rounded-3xl border ${glowClass} animate-pulse pointer-events-none opacity-90`}></div>)}

        <div className={`rounded-3xl border p-5 relative overflow-hidden transition-all shadow-xl ${auraDef?.isAnimated ? `p-[2px] ${glowClass}` : bgClass}`}>
          {auraDef?.isAnimated && (
            <div data-html2canvas-ignore="true" className={`absolute inset-[-150%] animate-[spin_4s_linear_infinite] ${auraDef.spinnerClass} pointer-events-none z-0`} />
          )}

          <div className={auraDef?.isAnimated ? `relative rounded-[22px] p-5 h-full w-full z-10 ${auraDef.profileBg}` : "h-full w-full relative z-10"}>

            {/* --- HEADER --- */}
            <div className="flex justify-between items-start mb-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center p-2 shrink-0 shadow-inner overflow-hidden relative">
                  {avatarImg ? <img src={avatarImg} className="w-full h-full object-contain relative z-10" alt="" /> : <UserIcon className="w-6 h-6 text-slate-500 relative z-10" />}
                </div>
                <div>
                  <h2 className={`text-xl sm:text-2xl font-semibold mb-1 ${auraDef ? auraDef.text : 'text-white'}`}>@{id}</h2>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {unlockedBg && !auraDef && <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-white/10 text-white backdrop-blur-sm border border-white/20">{unlockedBg.name}</span>}
                    {auraDef && <span className={`text-[10px] font-semibold px-2 py-0.5 rounded bg-black/60 ${auraDef.text} border-current opacity-80`}>{auraDef.name}</span>}
                    <span className="text-[11px] font-semibold text-amber-400 bg-amber-950/40 px-1.5 py-0.5 rounded border border-amber-500/30">⭐ {repVouches?.length || 0} Rep</span>
                    <span className="text-[11px] tabular-nums text-slate-400 bg-black/30 px-1.5 py-0.5 rounded ml-1">Joined {formatJoinDate(joinTime)}</span>
                  </div>
                </div>
              </div>
              {isSelf && (
                <div className="flex items-center gap-2 relative z-20" data-html2canvas-ignore="true">
                  <button onClick={handleShareProfile} disabled={isExporting} className="p-2.5 bg-indigo-600/80 hover:bg-indigo-500 rounded-xl border border-indigo-400/50 shadow-[0_0_14px_rgba(129,140,248,0.22)] text-white transition-colors">
                    {isExporting ? <span className="animate-pulse font-medium text-[11px]">...</span> : <Share2 className="w-4 h-4" />}
                  </button>
                  <button onClick={() => isEditingProfile ? handleSaveProfile() : setIsEditingProfile(true)} className="p-2.5 bg-black/40 hover:bg-black/60 rounded-xl border border-white/10 text-white transition-colors">
                    {isEditingProfile ? <Save className="w-4 h-4 text-emerald-400" /> : <Edit3 className="w-4 h-4" />}
                  </button>
                </div>
              )}
            </div>

            {profData.activeTitle && <div className="-mt-3 mb-4"><TitleTag id={profData.activeTitle} /></div>}

            {/* --- REAL-TIME STATS TOGGLE & PROGRESS BARS --- */}
            {!isEditing && (
              <>
                <div className="bg-black/40 p-1 rounded-xl mb-4 flex border border-white/5 shadow-inner" data-html2canvas-ignore="true">
                  {['All', 'C7S3', 'C7S4', 'C7MS', 'C8S1'].map(s => (
                    <button key={s} onClick={() => setCurrentFilter(s)} className={`flex-1 py-1.5 text-[11px] font-semibold rounded-lg transition-all duration-300 ${currentFilter === s ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'}`}>
                      {s === 'All' ? 'All Seasons' : s}
                    </button>
                  ))}
                </div>

                <div className="bg-black/30 border border-white/5 rounded-2xl p-4 mb-5 flex flex-col gap-4 shadow-sm">
                  <div>
                    <div className="flex justify-between items-end mb-1.5">
                      <span className="text-[11px] font-semibold text-slate-400">Collection</span>
                      <span className="text-sm leading-none font-semibold text-cyan-400">{colRate}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800/80">
                      <div className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 rounded-full transition-all duration-500" style={{ width: `${colRate}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-end mb-1.5">
                      <span className="text-[11px] font-semibold text-slate-400">Mastery</span>
                      <span className="text-sm leading-none font-semibold text-yellow-400">{mastRate}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800/80">
                      <div className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-full transition-all duration-500" style={{ width: `${mastRate}%` }}></div>
                    </div>
                  </div>
                </div>

                <PetBadgeCard viewerUid={user?.uid} ownerUid={uid} spritesDatabase={SPRITES_DATABASE} />
              </>
            )}

            {/* --- BIO & SOCIALS (DISPLAY MODE) --- */}
            {!isEditing && (profData.bio || profData.epicName || profData.twitchName || profData.tiktokName || profData.youtubeName || profData.kickName) && (
              <div className="mb-5 flex flex-col gap-3">
                {profData.bio && <p className="text-sm text-slate-300 px-3 py-2.5 border-l-2 border-indigo-500 bg-indigo-500/10 rounded-r-xl">"{profData.bio}"</p>}

                <div className="flex flex-col gap-3 mt-1">
                  {profData.epicName && (
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 bg-black/40 px-3 py-1.5 rounded-lg border border-white/5 w-fit">
                      <Gamepad2 className="w-4 h-4 text-blue-400" />
                      <span className="text-[11px] text-slate-500 mr-1">Epic ID</span>
                      <span className="text-white">{profData.epicName}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1 sm:gap-1.5">
                    {profData.twitchName && <a href={`https://twitch.tv/${profData.twitchName}`} target="_blank" rel="noopener noreferrer" className="px-1.5 sm:px-2.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center gap-1 sm:gap-1.5 text-purple-400 hover:bg-purple-500/20 hover:border-purple-500/40 transition-all"><Tv className="w-3 h-3 sm:w-3.5 sm:h-3.5" /><span className="text-[10px] sm:text-[11px] font-semibold">Twitch</span></a>}
                    {profData.tiktokName && <a href={`https://tiktok.com/@${profData.tiktokName}`} target="_blank" rel="noopener noreferrer" className="px-1.5 sm:px-2.5 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 flex items-center justify-center gap-1 sm:gap-1.5 text-pink-400 hover:bg-pink-500/20 hover:border-pink-500/40 transition-all"><Music className="w-3 h-3 sm:w-3.5 sm:h-3.5" /><span className="text-[10px] sm:text-[11px] font-semibold">TikTok</span></a>}
                    {profData.youtubeName && <a href={`https://youtube.com/@${profData.youtubeName}`} target="_blank" rel="noopener noreferrer" className="px-1.5 sm:px-2.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center gap-1 sm:gap-1.5 text-red-400 hover:bg-red-500/20 hover:border-red-500/40 transition-all"><Video className="w-3 h-3 sm:w-3.5 sm:h-3.5" /><span className="text-[10px] sm:text-[11px] font-semibold">YouTube</span></a>}
                    {profData.kickName && <a href={`https://kick.com/${profData.kickName}`} target="_blank" rel="noopener noreferrer" className="px-1.5 sm:px-2.5 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center gap-1 sm:gap-1.5 text-green-400 hover:bg-green-500/20 hover:border-green-500/40 transition-all"><Play className="w-3 h-3 sm:w-3.5 sm:h-3.5" /><span className="text-[10px] sm:text-[11px] font-semibold">Kick</span></a>}
                  </div>
                </div>
              </div>
            )}

            {/* --- EDIT MODE INPUTS --- */}
            {isEditing && (
              <div className="space-y-3 mb-6 bg-black/20 p-3 rounded-2xl border border-white/5">
                <span className="block text-[11px] font-semibold text-slate-500 mb-2">Edit Bio & Links</span>
                <textarea value={profileData.bio} onChange={(e) => setProfileData({ ...profileData, bio: e.target.value.substring(0, 100) })} placeholder="Enter bio (max 100 chars)..." className={`w-full bg-black/40 border border-white/10 rounded-xl p-3 ${inputSizeClass} text-white focus:outline-none focus:border-cyan-500 resize-none h-20`} />
                <div className="grid grid-cols-2 gap-2">
                  <div className="relative col-span-2">
                    <Gamepad2 className="w-4 h-4 text-blue-500 absolute left-3 top-2.5" />
                    <input type="text" value={profileData.epicName} onChange={(e) => setProfileData({ ...profileData, epicName: e.target.value })} placeholder="Epic Name" className={`w-full bg-black/40 border border-white/10 rounded-xl pl-9 pr-3 py-2 ${inputSizeClass} text-white focus:outline-none focus:border-blue-500`} />
                  </div>
                  <div className="relative">
                    <Tv className="w-4 h-4 text-purple-500 absolute left-3 top-2.5" />
                    <input type="text" value={profileData.twitchName} onChange={(e) => setProfileData({ ...profileData, twitchName: e.target.value })} placeholder="Twitch Username" className={`w-full bg-black/40 border border-white/10 rounded-xl pl-9 pr-3 py-2 ${inputSizeClass} text-white focus:outline-none focus:border-purple-500`} />
                  </div>
                  <div className="relative">
                    <Music className="w-4 h-4 text-pink-500 absolute left-3 top-2.5" />
                    <input type="text" value={profileData.tiktokName} onChange={(e) => setProfileData({ ...profileData, tiktokName: e.target.value })} placeholder="TikTok Username" className={`w-full bg-black/40 border border-white/10 rounded-xl pl-9 pr-3 py-2 ${inputSizeClass} text-white focus:outline-none focus:border-pink-500`} />
                  </div>
                  <div className="relative">
                    <Video className="w-4 h-4 text-red-500 absolute left-3 top-2.5" />
                    <input type="text" value={profileData.youtubeName} onChange={(e) => setProfileData({ ...profileData, youtubeName: e.target.value })} placeholder="YouTube Handle" className={`w-full bg-black/40 border border-white/10 rounded-xl pl-9 pr-3 py-2 ${inputSizeClass} text-white focus:outline-none focus:border-red-500`} />
                  </div>
                  <div className="relative">
                    <Play className="w-4 h-4 text-green-500 absolute left-3 top-2.5" />
                    <input type="text" value={profileData.kickName} onChange={(e) => setProfileData({ ...profileData, kickName: e.target.value })} placeholder="Kick Channel" className={`w-full bg-black/40 border border-white/10 rounded-xl pl-9 pr-3 py-2 ${inputSizeClass} text-white focus:outline-none focus:border-green-500`} />
                  </div>

                  {profileData.purchasedTitles?.length > 0 && (
                    <div className="col-span-2 mt-4 p-3 bg-black/40 rounded-xl border border-slate-700 flex flex-col gap-3">
                      <span className="block text-[11px] font-semibold text-amber-300"><Award className="w-3 h-3 inline mr-1" /> Title</span>
                      <div className="flex flex-wrap gap-2">
                        <button onClick={() => setProfileData({ ...profileData, activeTitle: null })} className={chipClass(!profileData.activeTitle)}>None</button>
                        {TITLES.filter((t) => profileData.purchasedTitles.includes(t.id)).map((t) => (
                          <button key={t.id} onClick={() => setProfileData({ ...profileData, activeTitle: t.id })} className={chipClass(profileData.activeTitle === t.id)}>{t.name}</button>
                        ))}
                      </div>
                    </div>
                  )}

                  {profileData.purchasedAuras?.length > 0 && (
                    <div className="col-span-2 mt-4 p-3 bg-black/40 rounded-xl border border-slate-700 flex flex-col gap-3">
                      <span className="block text-[11px] font-semibold text-emerald-400"><Eye className="w-3 h-3 inline mr-1" /> Equip Aura</span>
                      <div className="flex flex-wrap gap-2">
                        <button onClick={() => setProfileData({ ...profileData, activeAura: null })} className={`px-3 py-1.5 text-[11px] font-medium rounded-lg border transition-colors ${!profileData.activeAura ? 'bg-slate-700 text-white border-slate-500' : 'bg-black text-slate-500 border-slate-700 hover:text-slate-300'}`}>None</button>
                        {profileData.purchasedAuras.map(auraKey => {
                          const aDef = AURA_DICTIONARY[auraKey];
                          if (!aDef) return null;
                          return (
                            <button key={auraKey} onClick={() => setProfileData({ ...profileData, activeAura: auraKey })} className={`px-2 py-1.5 text-[11px] font-medium rounded-lg border transition-colors ${profileData.activeAura === auraKey ? 'bg-indigo-600 text-white border-indigo-400 shadow-[0_0_14px_rgba(129,140,248,0.22)]' : 'bg-black text-slate-400 border-slate-700 hover:border-slate-500'}`}>
                              {aDef.name}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {user?.uid === ADMIN_UID && (
                    <div className="col-span-2 mt-4 p-3 bg-black/60 rounded-xl border border-red-900/50 flex flex-col gap-3">
                      <div className="flex justify-between items-center">
                        <span className="block text-[11px] font-semibold text-red-500"><Crown className="w-3 h-3 inline mr-1" /> Admin Override</span>
                        <button onClick={(e) => { e.preventDefault(); calculateFragmentStats(); }} className="bg-red-900/50 hover:bg-red-800/50 text-red-400 px-2 py-1 rounded text-[11px] font-medium border border-red-500/30 transition-colors">Run Econ Check</button>
                      </div>
                      <div className="border-b border-red-900/30 pb-3">
                        <button onClick={() => setProfileData({ ...profileData, activeAura: null })} className={`px-3 py-1.5 text-[11px] font-medium rounded-lg border transition-colors ${!profileData.activeAura ? 'bg-slate-700 text-white border-slate-500' : 'bg-black text-slate-500 border-slate-700 hover:text-slate-300'}`}>Default (Milestones Only)</button>
                      </div>
                      {[1, 2, 3, 4].map(tierLevel => (
                        <div key={tierLevel}>
                          <span className={`block text-[11px] font-medium mb-1.5 ${tierLevel === 4 ? 'text-orange-500' : 'text-slate-500'}`}>{tierLevel === 4 ? 'Limited Auras' : `Tier ${tierLevel} Auras`}</span>
                          <div className="flex flex-wrap gap-2">
                            {Object.entries(AURA_DICTIONARY).filter(([_, aura]) => aura.tier === tierLevel).map(([key, a]) => (
                              <button key={key} onClick={() => {
                                const currentAuras = profileData.purchasedAuras || [];
                                const newAuras = currentAuras.includes(key) ? currentAuras : [...currentAuras, key];
                                setProfileData({ ...profileData, activeAura: key, purchasedAuras: newAuras });
                              }} className={`px-2 py-1.5 text-[11px] font-medium rounded-lg border transition-colors ${profileData.activeAura === key ? 'bg-indigo-600 text-white border-indigo-400 shadow-[0_0_14px_rgba(129,140,248,0.22)]' : 'bg-black text-slate-400 border-slate-700 hover:border-slate-500'}`}>
                                {a.name}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* --- TROPHY CASE --- */}
            <div>
              <h3 className="text-xs font-semibold text-slate-400 mb-2 flex items-center gap-1.5"><Award className="w-4 h-4" /> Trophy Case</h3>
              <div className="flex gap-2">
                {[0, 1, 2, 3].concat(profData.unlockedTrophySlot ? [4] : []).map(index => renderTrophySlot(profData.trophies?.[index], index, isSelf, isEditing, userMastery))}
              </div>
            </div>

            {/* --- SQUAD PET LEADERBOARD --- */}
            {!isEditing && (
              <div className="mt-5 empty:hidden">
                <PetLeaderboard viewerUid={user?.uid} ownerUid={uid} ownerName={id} friends={isSelf ? friendsList : activeViewingFriend?.friends} blocked={blockedUsers} spritesDatabase={SPRITES_DATABASE} />
              </div>
            )}

            {/* --- VOUCH BUTTON --- */}
            {!isSelf && uid && (
              <div className="mt-5 pt-5 border-t border-slate-800">
                <button
                  onClick={handleVouch}
                  disabled={repVouches?.includes(user.uid)}
                  className={`w-full py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${repVouches?.includes(user.uid) ? 'bg-amber-900/40 text-amber-500/50 border border-amber-500/20' : 'bg-amber-600 hover:bg-amber-500 text-white'}`}
                >
                  <Award className="w-4 h-4" /> {repVouches?.includes(user.uid) ? 'Vouched ✓' : 'Vouch Trader (+1 Rep)'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  if (isInitializing) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-slate-950 overflow-hidden relative font-sans px-4">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-600 rounded-full blur-[120px] opacity-20 pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-600 rounded-full blur-[120px] opacity-15 pointer-events-none" />
        <img src="/app_icon.webp" className="w-24 h-24 object-contain animate-pulse duration-[2000ms] z-10" alt="Loading Spritedex..." />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-slate-950 overflow-hidden relative font-sans px-4">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-600 rounded-full blur-[120px] opacity-20 pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-600 rounded-full blur-[120px] opacity-15 pointer-events-none" />

        <div className="bg-white/[0.03] backdrop-blur-xl p-8 rounded-2xl border border-white/10 w-full max-w-md shadow-2xl z-10 transition-all duration-300 hover:border-white/15">
          <div className="flex flex-col items-center text-center mb-8">
            <img src="/app_icon.webp" className="w-24 h-24 object-contain mb-4 animate-pulse duration-[4000ms]" alt="Spritedex Logo" />
            <h1 className="text-white text-3xl font-semibold mb-2 bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">Spritedex</h1>
            <p className="text-purple-400 text-sm font-semibold mb-1">Master your collection</p>
            <p className="text-slate-400 text-sm sm:text-base max-w-xs px-2">Spritedex is your ultimate companion for tracking Battle Royale Sprites. Sync your collection across devices, coordinate in-game drops by viewing your Sprite Squad's Extraction Targets, and keep track of your Mastery crowns all in one secure, real-time interface.</p>
          </div>

          <form onSubmit={handleAuth} className="space-y-5">
            {authError && (<div className="bg-red-950/50 border border-red-500/50 text-red-400 p-3 rounded-xl text-xs font-medium text-center animate-in fade-in zoom-in-95">{authError}</div>)}
            <div>
              <label className="block text-slate-300 text-xs font-medium mb-2">Email Address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all ${inputSizeClass}`} placeholder="name@example.com" required />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2"><label className="block text-slate-300 text-xs font-medium">Password</label></div>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className={`w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all ${inputSizeClass}`} placeholder="••••••••" required />
            </div>

            <div className="flex items-start gap-3 mt-4 mb-2 bg-slate-900/40 p-3 rounded-xl border border-slate-800">
              <input
                type="checkbox"
                id="eula-check"
                checked={eulaAccepted}
                onChange={(e) => setEulaAccepted(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded border-slate-700 text-purple-600 focus:ring-purple-500 bg-slate-950 accent-purple-500 shrink-0 cursor-pointer"
              />
              <label htmlFor="eula-check" className="text-[11px] sm:text-xs text-slate-400 leading-snug cursor-pointer select-none">
                I have read and agree to the <a href="/privacy-policy" target="_blank" className="text-purple-400 font-medium hover:underline" onClick={(e) => e.stopPropagation()}>End User License Agreement (EULA)</a>. I understand that abusive behavior or inappropriate content will result in an immediate ban.
              </label>
            </div>

            <button type="submit" disabled={isAuthLoading || !eulaAccepted} className={`w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium rounded-xl py-3 px-4 shadow-lg shadow-purple-900/30 transition-all duration-200 transform active:scale-[0.98] mt-2 text-sm ${(isAuthLoading || !eulaAccepted) ? 'opacity-50 cursor-not-allowed grayscale-[30%]' : ''}`}>
              {isAuthLoading ? 'Loading...' : (isLoginMode ? 'Sign In' : 'Create Account')}
            </button>
          </form>

          <div className="mt-6 text-center border-t border-white/5 pt-5 flex flex-col gap-3">
            <p className="text-slate-400 text-sm">
              {isLoginMode ? "Don't have an account?" : "Already have an account?"}{' '}
              <button type="button" onClick={() => setIsLoginMode(!isLoginMode)} className="text-purple-400 font-medium hover:text-purple-300 hover:underline transition-all bg-transparent border-none p-0 cursor-pointer">
                {isLoginMode ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
            {isLoginMode && (<button type="button" onClick={handlePasswordReset} className="text-xs text-slate-500 hover:text-slate-300 transition-colors">{resetSent ? 'Reset link sent!' : 'Forgot Password?'}</button>)}
            <p className="text-[11px] sm:text-xs text-slate-500 mt-2 leading-relaxed max-w-xs mx-auto">Unofficial product. Not affiliated with, authorized or endorsed by Epic Games or Fortnite. All materials used are trademarks and/or copyrighted works of Epic Games, Inc.</p>
          </div>
        </div>
      </div>
    );
  }

  if (user && isSettingSpriteId) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
        <div className="bg-slate-900 border border-cyan-500/40 shadow-[0_0_14px_rgba(34,211,238,0.22)] rounded-2xl p-8 max-w-sm w-full text-center">
          <div className="w-16 h-16 bg-cyan-950/50 rounded-full flex items-center justify-center mx-auto mb-4 border border-cyan-500/30"><Users className="w-8 h-8 text-cyan-400" /></div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-2">Claim Your Sprite ID</h2>
          <p className="text-sm sm:text-base text-slate-400 mb-6">We're launching new social features! Set your unique public Sprite ID so your friends can find you.</p>
          <form onSubmit={handleSaveSpriteId} className="space-y-4">
            <div>
              <input type="text" value={desiredSpriteId} onChange={(e) => setDesiredSpriteId(e.target.value.replace(/[^a-zA-Z0-9]/g, ''))} placeholder="e.g. ImBearKat" className={`w-full bg-black border border-slate-700 rounded-xl px-4 py-3 text-white text-center font-medium focus:border-cyan-500 focus:outline-none ${inputSizeClass}`} />
              {spriteIdError && <p className="text-red-400 text-xs mt-2 font-medium">{spriteIdError}</p>}
            </div>
            <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-semibold rounded-xl py-3 transition-colors">Lock it in</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f1115] bg-[radial-gradient(520px_420px_at_0%_0%,rgba(34,211,238,0.16),transparent),radial-gradient(520px_460px_at_100%_10%,rgba(236,72,153,0.14),transparent)] bg-no-repeat text-gray-100 flex flex-col font-sans select-none relative">

      {/* --- SETTINGS MODAL --- */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-[80] flex flex-col justify-end sm:justify-center items-center bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#171a21] w-full max-w-md rounded-t-3xl sm:rounded-3xl border-t sm:border border-slate-800 p-6 shadow-2xl animate-in slide-in-from-bottom-10">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-white">Settings</h2>
              <button onClick={() => setShowSettingsModal(false)} className="p-2 bg-black/40 rounded-full text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900/50 border border-slate-800">
                <div>
                  <span className="block text-xs font-medium text-slate-500">Logged in as</span>
                  <span className="block text-sm font-medium text-white mt-0.5">{user.email}</span>
                </div>
                <button onClick={() => { logOut(); setShowSettingsModal(false); }} className="p-2 bg-red-500/10 hover:bg-red-500/20 rounded-xl border border-red-500/20 text-red-400 transition-colors"><LogOut className="w-5 h-5" /></button>
              </div>
              <div className="h-px bg-slate-800/50 my-2" />
              <button onClick={() => { setShowSettingsModal(false); setShowPatchNotes(true); }} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-800/50 transition-colors text-left">
                <History className="w-6 h-6 text-slate-400" /><span className="text-base font-medium text-slate-200">What's new</span>
              </button>
              <button onClick={() => { setShowSettingsModal(false); setShowAboutModal(true); }} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-800/50 transition-colors text-left">
                <Info className="w-6 h-6 text-slate-400" /><span className="text-base font-medium text-slate-200">About</span>
              </button>
              <div className="h-px bg-slate-800/50 my-2" />

              <button onClick={() => { setShowSettingsModal(false); setShowBlockedUsersModal(true); }} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-800/50 transition-colors text-left w-full group">
                <div className="flex items-center gap-4">
                  <UserMinus className="w-6 h-6 text-amber-500/70 group-hover:text-amber-400" />
                  <span className="text-base font-medium text-amber-500/70 group-hover:text-amber-400">Manage Blocked Users</span>
                </div>
                {blockedUsers.length > 0 && <span className="text-[11px] font-semibold text-slate-400 bg-slate-900 border border-slate-700 px-2 py-1 rounded-md">{blockedUsers.length} Blocked</span>}
              </button>

              <button onClick={() => { setShowSettingsModal(false); setShowResetConfirm(true); playBeep(330, 'sine', 0.08); }} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-800/50 transition-colors text-left">
                <RotateCcw className="w-6 h-6 text-slate-400" /><span className="text-base font-medium text-slate-200">Reset collection</span>
              </button>

              <button onClick={handleDeleteAccount} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-red-950/30 transition-colors text-left group">
                <Trash2 className="w-6 h-6 text-red-500/70 group-hover:text-red-400" /><span className="text-base font-medium text-red-500/70 group-hover:text-red-400">Delete Account</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- MANAGE BLOCKED USERS MODAL --- */}
      {showBlockedUsersModal && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#171a21] border border-slate-700 rounded-2xl flex flex-col max-w-sm w-full h-[60vh] relative overflow-hidden shadow-2xl">
            <header className="p-4 border-b border-slate-800 flex justify-between items-center bg-[#13151b]">
              <h3 className="text-md sm:text-lg font-semibold text-white flex items-center gap-2"><UserMinus className="w-5 h-5 text-amber-500" /> Blocked Users</h3>
              <button onClick={() => setShowBlockedUsersModal(false)} className="text-slate-400 hover:text-white"><X className="w-6 h-6" /></button>
            </header>
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {blockedUsers.length === 0 ? (
                <div className="text-center p-8">
                  <UserMinus className="w-10 h-10 text-slate-700 mx-auto mb-3" />
                  <p className="text-sm text-slate-500 font-medium">No users blocked</p>
                </div>
              ) : (
                blockedUsers.map((blockedUser, idx) => (
                  <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex items-center justify-between">
                    <span className="text-sm font-medium text-white">@{blockedUser.spriteId || 'Unknown'}</span>
                    <button onClick={() => handleUnblockUser(blockedUser)} className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors">Unblock</button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- STANDALONE NEWS FEED MODAL --- */}
      {showNewsModal && (
        <div className="fixed inset-0 z-[80] flex flex-col justify-end sm:justify-center items-center bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#171a21] w-full max-w-md h-[85vh] rounded-t-3xl sm:rounded-3xl border-t sm:border border-cyan-500/50 shadow-[0_0_14px_rgba(34,211,238,0.22)] p-6 shadow-2xl animate-in slide-in-from-bottom-10 flex flex-col overflow-hidden">
            <div className="flex justify-between items-center mb-4 shrink-0">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2"><Newspaper className="w-6 h-6 text-cyan-400" /> Live News & Intel</h2>
              <button onClick={() => setShowNewsModal(false)} className="p-2 bg-black/40 rounded-full text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-4">
              {newsFeed.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8"><Newspaper className="w-12 h-12 text-slate-700 mb-3" /><p className="text-sm text-slate-400 font-medium">No News Broadcasts Available</p></div>
              ) : (newsFeed.map((news) => <NewsCard key={news.id} news={news} />))}
            </div>
          </div>
        </div>
      )}

      {/* --- THE BLACK MARKET (SHOP MODAL) --- */}
      {showShopModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#171a21] border border-emerald-500/60 shadow-[0_0_14px_rgba(52,211,153,0.22)] rounded-2xl flex flex-col max-w-sm w-full h-[85vh] relative overflow-hidden">
            <header className="p-4 border-b border-slate-800 flex justify-between items-center bg-[#13151b]">
              <h3 className="text-md sm:text-lg font-semibold text-emerald-400 flex items-center gap-2"><ShoppingBag className="w-5 h-5" /> The Black Market</h3>
              <button onClick={() => setShowShopModal(false)} className="text-slate-400 hover:text-white"><X className="w-6 h-6" /></button>
            </header>

            <div className="p-4 bg-emerald-950/20 border-b border-slate-800 flex justify-between items-center shrink-0">
              <span className="text-xs font-semibold text-slate-400">Available Balance</span>
              <div className="flex items-center gap-2">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-cyan-400"><path d="M12 2L2 12l10 10 10-10L12 2zM12 5.83L18.17 12 12 18.17 5.83 12 12 5.83z" /></svg>
                <span className="text-lg tabular-nums font-semibold text-white">{fragments.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">

              {/* TACTICAL UPGRADES */}
              <section>
                <h4 className="text-xs font-semibold text-slate-500 mb-3 flex items-center gap-2"><Target className="w-4 h-4" /> Tactical Upgrades</h4>
                <div className="flex flex-col gap-3">
                  {/* Streak Shield */}
                  <div className="bg-black/40 border border-cyan-400/25 rounded-xl p-3 flex items-center justify-between gap-3">
                    <div>
                      <span className="block text-sm font-semibold text-white">🛡️ Streak Shield</span>
                      <span className="block text-[11px] text-slate-400 mt-0.5">Miss a Daily Radar day and keep your streak. You have {streakShields} of {STREAK_SHIELD.max}.</span>
                    </div>
                    <button disabled={streakShields >= STREAK_SHIELD.max} onClick={handleBuyShield} className={`px-3 py-2 rounded-lg text-xs font-semibold shrink-0 border transition-colors ${streakShields >= STREAK_SHIELD.max ? 'text-emerald-500/60 border-emerald-500/20 cursor-not-allowed' : 'bg-cyan-400/10 border-cyan-400/60 text-cyan-200 shadow-[0_0_10px_rgba(34,211,238,0.35)] hover:bg-cyan-400/20'}`}>
                      {streakShields >= STREAK_SHIELD.max ? 'Full' : STREAK_SHIELD.price.toLocaleString()}
                    </button>
                  </div>

                  {/* 5th Trophy Slot */}
                  <div className="bg-black/40 border border-cyan-400/25 rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <span className="block text-sm font-semibold text-white">5th Trophy Slot</span>
                      <span className="block text-[11px] text-slate-400 mt-0.5">Expand your profile showcase.</span>
                    </div>
                    <button
                      disabled={profileData.unlockedTrophySlot}
                      onClick={async () => {
                        if (fragments < 2500) return alert("Not enough fragments!");
                        if (!window.confirm("Purchase 5th Trophy Slot for 2,500 Fragments?")) return;
                        try {
                          const newFrags = fragments - 2500;
                          const newProf = { ...profileData, unlockedTrophySlot: true };
                          await updateDoc(doc(db, "users", user.uid), { fragments: newFrags, profile: newProf });
                          setFragments(newFrags); setProfileData(newProf); playBeep(1046.50, 'sine', 0.2);
                        } catch { alert("Purchase didn't go through. Please try again."); }
                      }}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-300 ${profileData.unlockedTrophySlot ? 'bg-emerald-950/10 text-emerald-500/50 border border-emerald-500/20 cursor-not-allowed' : 'border bg-cyan-400/10 border-cyan-400/60 text-cyan-200 shadow-[0_0_10px_rgba(34,211,238,0.35)] hover:bg-cyan-400/20'}`}
                    >
                      {profileData.unlockedTrophySlot ? 'Owned' : '2,500'}
                    </button>
                  </div>

                  {/* 4th Extraction Target */}
                  <div className="bg-black/40 border border-cyan-400/25 rounded-xl p-3 flex items-center justify-between">
                    <div>
                      <span className="block text-sm font-semibold text-white">4th Target Slot</span>
                      <span className="block text-[11px] text-slate-400 mt-0.5">Track an extra Squad match.</span>
                    </div>
                    <button
                      disabled={profileData.unlockedTargetSlot}
                      onClick={async () => {
                        if (fragments < 4000) return alert("Not enough fragments!");
                        if (!window.confirm("Purchase 4th Target Slot for 4,000 Fragments?")) return;
                        try {
                          const newFrags = fragments - 4000;
                          const newProf = { ...profileData, unlockedTargetSlot: true };
                          await updateDoc(doc(db, "users", user.uid), { fragments: newFrags, profile: newProf });
                          setFragments(newFrags); setProfileData(newProf); playBeep(1046.50, 'sine', 0.2);
                        } catch { alert("Purchase didn't go through. Please try again."); }
                      }}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-300 ${profileData.unlockedTargetSlot ? 'bg-emerald-950/10 text-emerald-500/50 border border-emerald-500/20 cursor-not-allowed' : 'border bg-cyan-400/10 border-cyan-400/60 text-cyan-200 shadow-[0_0_10px_rgba(34,211,238,0.35)] hover:bg-cyan-400/20'}`}
                    >
                      {profileData.unlockedTargetSlot ? 'Owned' : '4,000'}
                    </button>
                  </div>
                </div>
              </section>

              {/* TITLES */}
              <section>
                <h4 className="text-xs font-semibold text-slate-500 mb-3 flex items-center gap-2"><Award className="w-4 h-4" /> Titles</h4>
                <p className="text-[11px] text-slate-500 mb-3">Shown under your name and next to your posts in Comms.</p>
                <div className="flex flex-col gap-2">
                  {TITLES.map((title) => {
                    const isOwned = profileData.purchasedTitles?.includes(title.id);
                    const isOn = isOwned && profileData.activeTitle === title.id;
                    return (
                      <div key={title.id} className="bg-black/40 border border-cyan-400/25 rounded-xl p-3 flex items-center justify-between gap-3">
                        <span className={`text-sm font-semibold ${title.color}`}>{title.name}</span>
                        <button onClick={() => handleTitle(title)} className={`px-3 py-2 rounded-lg text-xs font-semibold shrink-0 border transition-colors ${isOn ? 'text-emerald-400 border-emerald-500/50 shadow-[0_0_14px_rgba(52,211,153,0.22)]' : isOwned ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-cyan-400/10 border-cyan-400/60 text-cyan-200 shadow-[0_0_10px_rgba(34,211,238,0.35)] hover:bg-cyan-400/20'}`}>
                          {isOn ? 'Equipped ✓' : isOwned ? 'Equip' : title.price.toLocaleString()}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* COSMETIC AURAS */}
              <section>
                <h4 className="text-xs font-semibold text-slate-500 mb-3 flex items-center gap-2"><Eye className="w-4 h-4" /> Profile and Comms Auras</h4>
                <div className="flex flex-col gap-4">
                  {[4, 1, 2, 3].filter(tier => Object.entries(AURA_DICTIONARY).some(([key, aura]) => aura.tier === tier && isAuraOnSale(key))).map(tier => (
                    <div key={tier} className={`rounded-xl p-3 ${tier === 4 ? 'bg-orange-950/20 border border-orange-500/50 shadow-[0_0_14px_rgba(251,146,60,0.22)]' : 'bg-slate-900/50 border border-slate-800'}`}>
                      <span className={`block text-[11px] font-semibold mb-3 border-b pb-2 ${tier === 4 ? 'text-orange-400 border-orange-500/30' : 'text-slate-400 border-slate-800'}`}>
                        {tier === 4 ? LIMITED_SHOP_LABEL : `Tier ${tier}`}
                      </span>
                      <div className="flex flex-col gap-3">
                        {Object.entries(AURA_DICTIONARY).filter(([key, aura]) => aura.tier === tier && isAuraOnSale(key)).map(([key, aura]) => {
                          const cost = aura.price ?? (tier === 1 ? 1000 : tier === 2 ? 2500 : tier === 3 ? 5000 : 1250);
                          const isOwned = profileData.purchasedAuras?.includes(key);

                          return (
                            <div key={key} className="flex flex-col gap-2">
                              {/* Live Aura Preview Card */}
                              <div className={`relative rounded-xl overflow-hidden p-3 transition-all ${aura.isAnimated ? `p-[2px] ${aura.profileGlow}` : `border border-slate-700/50 ${aura.profileBg}`}`}>
                                {aura.isAnimated && (<div className={`absolute inset-[-150%] animate-[spin_4s_linear_infinite] ${aura.spinnerClass} pointer-events-none z-0`} />)}
                                <div className={aura.isAnimated ? `relative rounded-[10px] p-2 h-full w-full z-10 ${aura.profileBg} flex items-center justify-between` : "relative z-10 flex items-center justify-between"}>
                                  <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-black ${aura.ring}`}><span className="font-semibold text-xs">A</span></div>
                                    <span className={`text-sm font-semibold ${aura.text}`}>{aura.name}</span>
                                  </div>
                                </div>
                              </div>

                              {/* Purchase / Equip Button */}
                              <button
                                onClick={async () => {
                                  if (isOwned) {
                                    // EQUIP LOGIC
                                    if (profileData.activeAura === key) return; // already equipped
                                    try {
                                      const newProf = { ...profileData, activeAura: key };
                                      await updateDoc(doc(db, "users", user.uid), { profile: newProf });
                                      setProfileData(newProf); playBeep(880, 'sine', 0.1);
                                    } catch (e) { }
                                    return;
                                  }

                                  // PURCHASE LOGIC
                                  if (!isAuraOnSale(key)) return alert("This limited aura is no longer available.");
                                  if (fragments < cost) return alert("Not enough fragments!");
                                  if (!window.confirm(`Purchase ${aura.name} for ${cost.toLocaleString()} Fragments?`)) return;
                                  try {
                                    const newFrags = fragments - cost;
                                    const currentAuras = profileData.purchasedAuras || [];
                                    const newProf = { ...profileData, purchasedAuras: [...currentAuras, key] };
                                    await updateDoc(doc(db, "users", user.uid), { fragments: newFrags, profile: newProf });
                                    setFragments(newFrags); setProfileData(newProf); playBeep(1046.50, 'sine', 0.2);
                                  } catch { alert("Purchase didn't go through. Please try again."); }
                                }}
                                className={`w-full py-2.5 rounded-lg text-xs font-semibold transition-all duration-300 ${isOwned ? (profileData.activeAura === key ? 'bg-emerald-950/30 text-emerald-500 border border-emerald-500/50 shadow-[0_0_14px_rgba(52,211,153,0.22)] cursor-default' : 'bg-indigo-600 hover:bg-indigo-500 text-white') : 'border bg-cyan-400/10 border-cyan-400/60 text-cyan-200 shadow-[0_0_10px_rgba(34,211,238,0.35)] hover:bg-cyan-400/20'}`}
                              >
                                {isOwned ? (profileData.activeAura === key ? 'Equipped ✓' : 'Equip') : `${cost.toLocaleString()} Fragments`}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* SPRITE PET CLOSET */}
              {isPetEnabledFor(user?.uid) && (
                <PetClosetShop fragments={fragments} petItems={petItems} petLook={petLook} onBuy={handleBuyPetItem} onEquip={handleEquipPetItem} />
              )}

            </div>
          </div>
        </div>
      )}

      {/* --- RADAR SWEEP MODAL --- */}
      {showRadarModal && (
        <div className="fixed inset-0 z-[90] flex flex-col justify-end sm:justify-center items-center bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#171a21] w-full max-w-md rounded-t-3xl sm:rounded-3xl border-t sm:border border-slate-800 p-6 shadow-2xl animate-in slide-in-from-bottom-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-[50px] pointer-events-none" />
            <div className="flex justify-between items-start mb-6 relative z-10">
              <div>
                <h2 className="text-2xl font-semibold text-cyan-400 flex items-center"><Radar className="w-6 h-6 mr-2" /> Daily Radar</h2>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <p className="w-full text-xs text-slate-400 font-medium">{canSweepToday ? "Scanner ready. Initiate sweep." : "Radar cooling down."}</p>
                  {sweepStreak >= 1 && (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-gradient-to-br from-red-900/60 to-orange-900/40 border border-red-500/50 text-red-400 flex items-center gap-1">🔥 {sweepStreak} Day Streak</span>
                  )}
                  {streakShields > 0 && (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md border border-sky-500/40 text-sky-300">🛡️ {streakShields}</span>
                  )}
                </div>
              </div>
              <button onClick={() => setShowRadarModal(false)} className="p-2 bg-black/40 rounded-full text-slate-400 hover:text-white transition-colors"><X className="w-5 h-5" /></button>
            </div>

            <div className="bg-black/80 border-y border-slate-800 p-6 mb-6 flex flex-col items-center justify-center relative rounded-xl z-10">
              <span className="text-[11px] font-semibold text-slate-500 mb-2">Vaulted Fragments</span>
              <div className="flex items-center gap-3">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-cyan-400 animate-pulse"><path d="M12 2L2 12l10 10 10-10L12 2zM12 5.83L18.17 12 12 18.17 5.83 12 12 5.83z" /></svg>
                <span className="text-4xl tabular-nums font-semibold text-cyan-50">{fragments}</span>
              </div>
            </div>

            {canSweepToday ? (
              <div className="relative z-10 mb-6 touch-none select-none">
                <div className="relative w-full h-14 bg-slate-900 rounded-xl overflow-hidden border border-cyan-800">
                  <div className="absolute top-0 left-0 h-full bg-cyan-600 transition-all duration-75" style={{ width: `${holdProgress}%` }} />
                  <button onMouseDown={startHold} onMouseUp={endHold} onMouseLeave={endHold} onTouchStart={startHold} onTouchEnd={endHold} disabled={isSweeping} className="absolute inset-0 w-full h-full flex items-center justify-center text-white font-semibold text-sm z-10 outline-none">
                    {isSweeping ? "Scanning..." : holdProgress > 0 ? "Holding..." : "Press and hold to sweep"}
                  </button>
                </div>
                <p className="text-center text-[11px] text-cyan-500/70 font-medium mt-2">Hold for 2 seconds</p>
              </div>
            ) : (
              <div className="relative z-10 mb-6 bg-slate-900/50 border border-slate-800 rounded-xl py-4 flex flex-col items-center justify-center gap-1">
                <span className="text-[11px] font-semibold text-slate-500">Sweep on Cooldown</span>
                <span className="text-lg tabular-nums font-semibold text-slate-300">{timeUntilNextSweep}</span>
              </div>
            )}

            {sweepResult && (
              <div className="mb-6 p-3 bg-cyan-950/40 rounded-xl border border-cyan-500/30 shadow-[0_0_14px_rgba(34,211,238,0.22)] text-center animate-in zoom-in-95 duration-200 relative z-10">
                <p className="text-xs font-semibold text-cyan-300">{sweepResult}</p>
              </div>
            )}

            {dailyIntel && (
              <div className="mb-6 p-4 bg-indigo-950/40 rounded-xl border border-indigo-500/30 shadow-[0_0_14px_rgba(129,140,248,0.22)] text-center animate-in zoom-in-95 duration-500 relative z-10">
                <div className="flex items-center justify-center gap-2 mb-2"><Radar className="w-4 h-4 text-indigo-400 animate-pulse" /><span className="text-[11px] font-semibold text-indigo-400">Decrypted AI Intel</span></div>
                <p className="text-xs text-slate-300 font-medium leading-relaxed">"{dailyIntel}"</p>
              </div>
            )}

            <div className="p-4 bg-slate-900/80 rounded-xl border border-emerald-500/30 shadow-[0_0_14px_rgba(52,211,153,0.22)] flex items-start relative z-10">
              <div className="text-emerald-400 mr-3 mt-0.5 shrink-0"><ShoppingBag className="w-5 h-5" /></div>
              <div>
                <p className="text-xs font-semibold text-emerald-400 mb-1">The Black Market is open</p>
                <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed font-medium">Tap the Shopping Bag icon in the top menu to spend your Fragments on premium Profile Auras, extra Trophy slots, and tactical upgrades.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- COMMS: CREATE / EDIT POST MODAL --- */}
      {showCreatePost && (
        <div className="fixed inset-0 z-[80] flex flex-col justify-end sm:justify-center items-center bg-black/90 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#171a21] w-full max-w-md h-[85vh] rounded-t-3xl sm:rounded-3xl border-t sm:border border-indigo-500/50 shadow-[0_0_14px_rgba(129,140,248,0.22)] p-5 shadow-2xl animate-in slide-in-from-bottom-10 flex flex-col overflow-hidden relative">
            <div className="flex justify-between items-center mb-4 shrink-0">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2"><Radio className="w-5 h-5 text-indigo-400" /> {editingPostId ? 'Edit Transmission' : 'New Transmission'}</h2>
              <button onClick={() => { setShowCreatePost(false); setPostText(""); setPostLookingFor(null); setPostOffering(null); setEditingPostId(null); }} className="p-2 bg-black/40 rounded-full text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex gap-2 mb-4">
              <button onClick={() => setPostType('general')} className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-colors border ${postType === 'general' ? 'bg-indigo-600 text-white border-indigo-400 shadow-[0_0_14px_rgba(129,140,248,0.22)]' : 'bg-black/40 text-slate-400 border-slate-800'}`}>General</button>
              <button onClick={() => setPostType('trade')} className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-colors border ${postType === 'trade' ? 'bg-cyan-600 text-white border-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.22)]' : 'bg-black/40 text-slate-400 border-slate-800'}`}>Trade Board</button>
            </div>
            <div className="flex-1 overflow-y-auto flex flex-col gap-4">
              <div className="relative">
                <textarea value={postText} onChange={(e) => setPostText(e.target.value.substring(0, 200))} placeholder={postType === 'trade' ? "Add trade details (optional)..." : "Broadcast to the network..."} className={`w-full bg-black/50 border border-slate-800 rounded-xl p-4 ${responsiveInputSizeClass} text-white focus:outline-none focus:border-indigo-500 resize-none h-32`} />
                <span className={`absolute bottom-3 right-3 text-[11px] tabular-nums font-medium ${postText.length >= 200 ? 'text-red-400' : 'text-slate-500'}`}>{postText.length}/200</span>
              </div>
              {postType === 'trade' && (
                <div className="flex gap-3">
                  <div className="flex-1 flex flex-col gap-1.5">
                    <span className="text-[11px] font-semibold text-cyan-400 text-center">Looking For</span>
                    {postLookingFor ? (
                      <div className="h-20 border border-cyan-500/50 shadow-[0_0_14px_rgba(34,211,238,0.22)] rounded-xl bg-cyan-950/30 relative flex flex-col items-center justify-center overflow-hidden">
                        <button onClick={() => setPostLookingFor(null)} className="absolute top-1 right-1 bg-black/80 rounded-full p-1 text-slate-400 hover:text-white z-20"><X className="w-3 h-3" /></button>
                        <img src={SPRITES_DATABASE.find(s => s.id === postLookingFor.split('_')[0])?.images[postLookingFor.split('_')[1]]} className="w-10 h-10 object-contain z-10" alt="" />
                      </div>
                    ) : (
                      <button onClick={() => { setSelectorContext('commsLooking'); setShowSpriteSelector(true); }} className="h-20 border border-dashed border-slate-700 rounded-xl flex items-center justify-center bg-black/40 hover:bg-black/60 transition-colors"><Plus className="w-6 h-6 text-slate-600" /></button>
                    )}
                  </div>
                  <div className="flex-1 flex flex-col gap-1.5">
                    <span className="text-[11px] font-semibold text-emerald-400 text-center">Offering</span>
                    {postOffering ? (
                      <div className="h-20 border border-emerald-500/50 shadow-[0_0_14px_rgba(52,211,153,0.22)] rounded-xl bg-emerald-950/30 relative flex flex-col items-center justify-center overflow-hidden">
                        <button onClick={() => setPostOffering(null)} className="absolute top-1 right-1 bg-black/80 rounded-full p-1 text-slate-400 hover:text-white z-20"><X className="w-3 h-3" /></button>
                        <img src={SPRITES_DATABASE.find(s => s.id === postOffering.split('_')[0])?.images[postOffering.split('_')[1]]} className="w-10 h-10 object-contain z-10" alt="" />
                      </div>
                    ) : (
                      <button onClick={() => { setSelectorContext('commsOffering'); setShowSpriteSelector(true); }} className="h-20 border border-dashed border-slate-700 rounded-xl flex items-center justify-center bg-black/40 hover:bg-black/60 transition-colors"><Plus className="w-6 h-6 text-slate-600" /></button>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className="pt-4 shrink-0">
              <button
                onClick={handlePostSubmit}
                disabled={isSubmittingPost || (postType === 'general' ? !postText.trim() : (!postLookingFor && !postOffering))}
                className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:hover:bg-indigo-600 text-white font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <Radio className="w-5 h-5" /> Broadcast
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- TARGET/TROPHY/COMMS SELECTOR MODAL --- */}
      {showSpriteSelector && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#171a21] border border-cyan-500/60 shadow-[0_0_14px_rgba(34,211,238,0.22)] rounded-2xl flex flex-col max-w-sm w-full h-[75vh] relative overflow-hidden">
            <header className="p-4 border-b border-slate-800 flex justify-between items-center bg-[#13151b]">
              <h3 className="text-md sm:text-lg font-semibold text-cyan-400 flex items-center gap-2"><Target className="w-5 h-5" /> Select Sprite</h3>
              <button onClick={() => setShowSpriteSelector(false)} className="text-slate-400 hover:text-white"><X className="w-6 h-6" /></button>
            </header>
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
              {SPRITES_DATABASE.map(sprite => {
                // RESTRICT TRADE BOARD AND EXTRACTIONS TO ACTIVE SEASONS ONLY (earlier seasons are vaulted in game)
                if ((selectorContext === 'commsLooking' || selectorContext === 'commsOffering' || selectorContext === 'extraction') && !ACTIVE_SEASONS.includes(sprite.season)) {
                  return null;
                }

                let validVariants = [];
                if (selectorContext === 'trophy' || selectorContext === 'commsOffering') {
                  validVariants = sprite.variants.filter(v => collection[sprite.id]?.[v]);
                } else if (selectorContext === 'extraction' || selectorContext === 'commsLooking') {
                  validVariants = sprite.variants.filter(v => selectorContext === 'commsLooking' ? !isVariantLocked(sprite.id, v) : (!collection[sprite.id]?.[v] && !isVariantLocked(sprite.id, v)));
                }

                if (validVariants.length === 0) return null;

                return (
                  <div key={sprite.id} className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                    <span className="text-sm font-semibold text-white mb-2 block">{sprite.name}</span>
                    <div className="grid grid-cols-6 gap-2">
                      {validVariants.map(v => (
                        <button key={v} onClick={() => handleSpriteSelect(sprite.id, v)} className="flex flex-col items-center p-2 rounded-lg border border-slate-700 bg-black/40 hover:bg-slate-800 transition-colors overflow-hidden">
                          <img src={sprite.images[v]} className="w-8 h-8 object-contain mb-1" alt="" />
                          <span className={`text-[10px] sm:text-[10px] font-semibold truncate w-full text-center ${VARIANT_INFO[v]?.color}`}>
                            {v === 'holofoil' ? 'Holo' : v === 'cheatmaster' ? 'Cheat' : v === 'loothacker' ? 'Hacker' : v === 'bountyhunter' ? 'Bounty' : v === 'trickortreat' ? 'TrT' : v === 'outoftime' ? 'Time' : label(v)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* --- ABOUT MODAL --- */}
      {showAboutModal && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#171a21] border border-slate-700 rounded-2xl flex flex-col max-w-sm w-full relative overflow-hidden shadow-2xl">
            <header className="p-4 border-b border-slate-800 flex justify-between items-center bg-[#13151b]">
              <h3 className="text-md sm:text-lg font-semibold text-white flex items-center gap-2"><Info className="w-5 h-5 text-indigo-400" /> About</h3>
              <button onClick={() => setShowAboutModal(false)} className="text-slate-400 hover:text-white"><X className="w-6 h-6" /></button>
            </header>
            <div className="p-6 flex flex-col items-center text-center gap-4">
              <img src="/app_icon.webp" className="w-24 h-24 object-contain mb-1" alt="Spritedex Logo" />
              <div>
                <h2 className="text-2xl font-semibold text-white mb-0.5">Spritedex</h2>
                <span className="text-xs tabular-nums text-cyan-400">Version {PATCH_NOTES[0].version}</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mt-2">Spritedex is your ultimate companion for tracking Battle Royale Sprites. Sync your collection across devices, coordinate in-game drops by viewing your Sprite Squad's Extraction Targets, and keep track of your Mastery crowns all in one secure, real-time interface.</p>
              <div className="bg-amber-950/20 border border-amber-500/20 rounded-xl p-3 flex items-start gap-2 text-left mt-2">
                <AlertTriangle className="w-4 h-4 text-amber-500/70 shrink-0 mt-0.5" />
                <p className="text-[11px] text-slate-400 leading-relaxed">Unofficial product. Not affiliated with, authorized or endorsed by Epic Games or Fortnite. All materials used are trademarks and/or copyrighted works of Epic Games, Inc.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL: SPRITE INSPECTION --- */}
      {selectedSprite && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in zoom-in-95 duration-200">
          {(() => {
            const sprite = SPRITES_DATABASE.find(s => s.id === selectedSprite.id);
            const validVariants = sprite.variants; const v = selectedSprite.variant;
            const vIndex = validVariants.indexOf(v); const isLocked = isVariantLocked(sprite.id, v);
            const isCollected = collection[sprite.id]?.[v]; const isMastered = mastery[sprite.id]?.[v];
            const variantModifier = getVariantModifierText(v);
            const abilityText = sprite.baseAbility;

            return (
              <div className="bg-[#171a21] border border-slate-700/80 rounded-3xl w-full max-w-sm overflow-hidden relative">
                <button onClick={() => setSelectedSprite(null)} className="absolute top-4 right-4 z-50 p-2 bg-black/60 rounded-full text-slate-400 hover:text-white transition-colors"><X className="w-5 h-5" /></button>
                <div className={`w-full aspect-square bg-gradient-to-b ${RARITY_BG_GRADIENTS[sprite.rarity]} flex items-center justify-center relative`}>
                  {validVariants.length > 1 && <button onClick={() => setSelectedSprite({ id: sprite.id, variant: validVariants[vIndex === 0 ? validVariants.length - 1 : vIndex - 1] })} className="absolute left-4 z-40 p-2 bg-black/40 rounded-full hover:bg-black/60 transition-colors"><ChevronLeft className="w-6 h-6 text-white" /></button>}
                  <img src={sprite.images[v]} className={`w-32 h-32 sm:w-40 sm:h-40 object-contain ${isLocked ? 'grayscale opacity-75' : ''}`} alt="" />
                  {validVariants.length > 1 && <button onClick={() => setSelectedSprite({ id: sprite.id, variant: validVariants[vIndex === validVariants.length - 1 ? 0 : vIndex + 1] })} className="absolute right-4 z-40 p-2 bg-black/40 rounded-full hover:bg-black/60 transition-colors"><ChevronRight className="w-6 h-6 text-white" /></button>}
                </div>
                <div className="p-5 flex flex-col gap-4">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-semibold text-white">{v !== 'base' ? `${label(v)} ` : ''}{sprite.name}</h3>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span className={`text-[11px] sm:text-[11px] font-semibold px-2 py-0.5 rounded border ${RARITY_COLORS[sprite.rarity]}`}>{label(sprite.rarity.toLowerCase())}</span>
                      <span className={`text-[11px] sm:text-[11px] font-semibold px-2 py-0.5 rounded border border-slate-700 bg-slate-800 ${VARIANT_INFO[v]?.color}`}>{label(v)}</span>
                      {!ACTIVE_SEASONS.includes(sprite.season) && <span className="text-[11px] sm:text-[11px] font-semibold px-2 py-0.5 rounded border border-slate-700 bg-slate-900 text-slate-400">Vaulted</span>}
                      {isLocked && <span className="text-[11px] sm:text-[11px] font-semibold px-2 py-0.5 rounded border border-amber-500/50 bg-amber-950/60 text-amber-400 flex items-center gap-1"><Lock className="w-3 h-3" /> Locked</span>}
                    </div>
                  </div>
                  <div className="bg-black/30 rounded-xl p-3 border border-slate-800/60">
                    <p className="text-sm text-slate-300 leading-snug"><span className="tabular-nums text-[11px] font-semibold text-cyan-400 block mb-1">Base Ability:</span>{abilityText}</p>
                    {variantModifier && <p className="text-sm text-slate-200 mt-2 pt-2 border-t border-slate-800/60"><span className="tabular-nums text-[11px] font-semibold text-yellow-400 block mb-1">+{label(v)} Modifier:</span>{variantModifier}</p>}
                  </div>
                  <div className="flex gap-2">
                    {isLocked ? (
                      <div className="flex-1 flex flex-col items-center justify-center py-2.5 rounded-xl border bg-slate-900/60 border-amber-500/40 shadow-[0_0_14px_rgba(251,191,36,0.22)] text-amber-400"><Lock className="w-5 h-5 mb-1" /><span className="text-[11px] font-semibold">Locked</span></div>
                    ) : (
                      <>
                        {!isMasteryView && <button onClick={() => handleToggleCheck(sprite.id, v)} className={`flex-1 flex flex-col items-center justify-center py-2.5 rounded-xl border transition-all ${isCollected ? 'bg-cyan-900/40 border-cyan-500 shadow-[0_0_14px_rgba(34,211,238,0.22)] text-cyan-400' : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:border-slate-500'}`}>{isCollected ? <CheckCircle className="w-5 h-5 mb-1" /> : <Circle className="w-5 h-5 mb-1 opacity-50" />}<span className="text-[11px] font-semibold">{isCollected ? "Collected" : "Collect"}</span></button>}
                        {isMasteryView && <button onClick={() => toggleMastery(sprite.id, v)} className={`flex-1 flex flex-col items-center justify-center py-2.5 rounded-xl border transition-all ${!isCollected ? 'opacity-30 cursor-not-allowed bg-slate-900 border-slate-800 text-slate-600' : isMastered ? 'bg-yellow-900/40 border-yellow-500 shadow-[0_0_14px_rgba(250,204,21,0.22)] text-yellow-400' : 'bg-slate-900/60 border-slate-700 text-slate-400 hover:border-yellow-500/50 hover:text-yellow-500'}`}><Crown className="w-5 h-5 mb-1" /><span className="text-[11px] font-semibold">{isMastered ? "Mastered" : "Set Lvl 5"}</span></button>}
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* --- TRANSMISSION SPLASH SCREEN --- */}
      {showTransmission && (
        <div className={`fixed inset-0 z-[60] flex items-center justify-center ${isIOS ? 'px-4 pb-4 pt-14' : 'p-4'} bg-black/90 backdrop-blur-md animate-in fade-in duration-300`}>
          <div className="bg-[#171a21] border border-cyan-500 shadow-[0_0_14px_rgba(34,211,238,0.22)] rounded-2xl max-w-sm w-full max-h-full relative overflow-hidden flex flex-col">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse"></div>
            <header className="p-5 border-b border-cyan-900/50 flex flex-col items-center text-center shrink-0">
              <div className="w-12 h-12 bg-cyan-950/50 rounded-full border border-cyan-500/40 flex items-center justify-center mb-3"><Radar className="w-6 h-6 text-cyan-400 animate-pulse" /></div>
              <h2 className="text-xl sm:text-2xl font-semibold text-cyan-400">Incoming Transmission</h2>
              <span className="text-[11px] sm:text-xs tabular-nums text-cyan-600 mt-1">Update {PATCH_NOTES[0].version} Deployed</span>
            </header>
            <div className="p-5 flex flex-col gap-4 overflow-y-auto overscroll-contain">
              <h3 className="text-md sm:text-lg font-medium text-white text-center">{PATCH_NOTES[0].title}</h3>
              <ul className="space-y-3">
                {PATCH_NOTES[0].changes.map((change, idx) => (<li key={idx} className="flex items-start gap-2 text-sm text-slate-300 leading-relaxed"><CheckCircle className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />{change}</li>))}
              </ul>
            </div>
            <div className="p-5 pt-4 border-t border-cyan-900/50 shrink-0">
              <button onClick={handleAcknowledgeTransmission} className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-semibold py-3 rounded-xl transition-colors">Acknowledge</button>
            </div>
          </div>
        </div>
      )}

      {/* --- MENU: PATCH NOTES HUB --- */}
      {showPatchNotes && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#171a21] border border-slate-700 rounded-2xl flex flex-col max-w-sm w-full h-[80vh] relative overflow-hidden">
            <header className="p-4 border-b border-slate-800 flex justify-between items-center bg-[#13151b]">
              <h3 className="text-md sm:text-lg font-semibold text-white flex items-center gap-2"><FileText className="w-5 h-5 text-purple-400" /> What's new</h3>
              <button onClick={() => setShowPatchNotes(false)} className="text-slate-400 hover:text-white"><X className="w-6 h-6" /></button>
            </header>
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
              <section className="flex flex-col gap-4">
                {PATCH_NOTES.map((note, index) => (
                  <div key={index} className="bg-black/40 border border-slate-800 rounded-xl p-4">
                    <div className="flex justify-between items-center mb-2"><span className="text-base sm:text-lg font-semibold text-white">{note.version}</span><span className="text-[11px] sm:text-xs tabular-nums text-slate-500">{note.date}</span></div>
                    <span className="text-sm font-medium text-cyan-400 block mb-3">{note.title}</span>
                    <ul className="space-y-2">{note.changes.map((change, cIdx) => (<li key={cIdx} className="text-xs sm:text-sm text-slate-400 leading-relaxed flex items-start gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-1.5 shrink-0"></span>{change}</li>))}</ul>
                  </div>
                ))}
              </section>
            </div>
          </div>
        </div>
      )}

      {/* --- RESET DATA CONFIRMATION MODAL --- */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#171a21] border border-red-500/60 rounded-2xl p-6 max-w-sm w-full text-center relative">
            <button onClick={() => { setShowResetConfirm(false); playBeep(440, 'sine', 0.05); }} className="absolute top-4 right-4 p-1 text-slate-400 hover:text-white rounded-lg bg-black/40 border border-slate-800"><X className="w-4 h-4" /></button>
            <div className="mx-auto w-12 h-12 rounded-full bg-red-950/60 border border-red-500/40 flex items-center justify-center mb-4"><AlertTriangle className="w-6 h-6 text-red-400" /></div>
            <h3 className="text-xl sm:text-2xl font-semibold text-white">Reset collection?</h3>
            <p className="text-sm sm:text-base text-slate-400 mt-2 leading-relaxed">This action will completely wipe your checked archive configurations. Mastery counts and storage caches will revert back to 0%.</p>
            <div className="grid grid-cols-2 gap-3 mt-6">
              <button onClick={() => { setShowResetConfirm(false); playBeep(440, 'sine', 0.05); }} className="py-2.5 text-sm font-semibold tabular-nums bg-black/40 text-slate-300 border border-slate-800 rounded-xl hover:bg-black/60">Cancel</button>
              <button onClick={handleAbsoluteReset} className="py-2.5 text-sm font-semibold tabular-nums bg-gradient-to-r from-red-600 to-rose-700 text-white border border-red-500/40 rounded-xl hover:brightness-110">Reset</button>
            </div>
          </div>
        </div>
      )}

      {/* --- UNFRIEND CONFIRMATION MODAL --- */}
      {showUnfriendConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#171a21] border border-amber-500/60 shadow-[0_0_14px_rgba(251,191,36,0.22)] rounded-2xl p-6 max-w-sm w-full text-center relative">
            <button onClick={() => setShowUnfriendConfirm(null)} className="absolute top-4 right-4 p-1 text-slate-400 hover:text-white rounded-lg bg-black/40"><X className="w-4 h-4" /></button>
            <div className="mx-auto w-12 h-12 rounded-full bg-amber-950/60 border border-amber-500/40 flex items-center justify-center mb-4"><UserMinus className="w-6 h-6 text-amber-400" /></div>
            <h3 className="text-xl sm:text-2xl font-semibold text-white">Remove friend?</h3>
            <p className="text-sm sm:text-base text-slate-400 mt-2 leading-relaxed">Are you sure you want to remove <span className="text-amber-400 font-medium">@{showUnfriendConfirm.spriteId}</span>? This severs connection access across both profiles immediately.</p>
            <div className="grid grid-cols-2 gap-3 mt-6">
              <button onClick={() => setShowUnfriendConfirm(null)} className="py-2.5 text-sm font-semibold tabular-nums bg-black/40 text-slate-300 border border-slate-800 rounded-xl">Cancel</button>
              <button onClick={handleUnfriendExecution} className="py-2.5 text-sm font-semibold tabular-nums bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-xl">Unfriend</button>
            </div>
          </div>
        </div>
      )}

      {/* --- READ-ONLY FRIEND COLLECTION INSPECTOR --- */}
      {activeViewingFriend && (
        <div className="fixed inset-0 z-50 bg-[#0f1115] flex flex-col animate-in slide-in-from-bottom duration-300 overflow-y-auto pb-12">
          <header className={`bg-[#13151b]/95 backdrop-blur-md border-b border-indigo-500 px-4 pb-4 ${Capacitor.getPlatform() === 'ios' ? 'pt-14' : 'pt-4'} sticky top-0 z-50 flex justify-between items-center`}>
            <h2 className="text-xl sm:text-2xl font-semibold text-white flex items-center gap-2"><UserIcon className="w-5 h-5 text-indigo-400" /> Profile</h2>
            <button onClick={() => setActiveViewingFriend(null)} className="flex items-center gap-1 bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-300 hover:text-white transition-colors"><X className="w-4 h-4" /> Close</button>
          </header>

          <div className="max-w-md w-full mx-auto p-4 flex flex-col gap-4 mt-2">
            {renderProfileCard(activeViewingFriend.spriteId, activeViewingFriend.profile, activeViewingFriend.sprites, activeViewingFriend.mastery, activeViewingFriend.creationTime, false, activeViewingFriend.reputationVouches, activeViewingFriend.uid, activeViewingFriend.unlockedMilestones)}

            <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-700 to-transparent my-2" />

            <section className="flex flex-col gap-2 bg-[#171a21] p-3 rounded-xl border border-slate-800">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-indigo-400/70 absolute left-3 top-3" />
                  <input type="text" placeholder="Search Archive..." value={fSearchQuery} onChange={(e) => setFSearchQuery(e.target.value)} className={`w-full bg-black/50 border border-slate-800 rounded-xl pl-9 pr-3 py-2 ${responsiveInputSizeClass} text-white focus:outline-none focus:border-indigo-500`} />
                </div>
                <button onClick={() => setShowFFilters(!showFFilters)} className={`px-4 flex items-center gap-2 rounded-xl border transition-all font-semibold text-xs ${showFFilters ? 'bg-indigo-900/40 border-indigo-500 shadow-[0_0_14px_rgba(129,140,248,0.22)] text-indigo-400' : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-800'}`}>
                  <Filter className="w-4 h-4" /> Filters {showFFilters ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              {showFFilters && (
                <div className="flex flex-col gap-4 mt-3 pt-3 border-t border-slate-800/80 animate-in slide-in-from-top-2">
                  <div>
                    <span className="text-xs text-slate-500 font-medium mb-2 block">Sort By</span>
                    <div className="flex flex-wrap gap-1.5">
                      {['A-Z', 'Z-A', 'Rarity (High to Low)', 'Rarity (Low to High)'].map(sort => (
                        <button key={sort} onClick={() => setFSortBy(sort)} className={chipClass(fSortBy === sort)}>
                          {sort === 'A-Z' ? "Alphabetical (A-Z)" : sort === 'Z-A' ? "Alphabetical (Z-A)" : sort === 'Rarity (High to Low)' ? "Rarity (High to Low)" : "Rarity (Low to High)"}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-medium mb-2 block">Season Filter</span>
                    <div className="flex flex-wrap gap-1.5">
                      {['All', 'C7S3', 'C7S4', 'C7MS', 'C8S1'].map(season => (
                        <button key={season} onClick={() => setFSeasonFilter(season)} className={chipClass(fSeasonFilter === season)}>
                          {season === 'All' ? 'All Seasons' : SEASON_LABELS[season]}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-medium mb-2 block">Rarity</span>
                    <div className="flex flex-wrap gap-1.5">
                      {['All', 'Mythic', 'Legendary', 'Epic', 'Rare', 'Unknown'].map(rarity => (
                        <button key={rarity} onClick={() => setFRarityFilter(rarity)} className={chipClass(fRarityFilter === rarity)}>
                          {label(rarity.toLowerCase())}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-medium mb-2 block">Variant Type</span>
                    <div className="flex flex-wrap gap-1.5">
                      {['All', 'Base', 'Gold', 'Gummy', 'Galaxy', 'Holofoil', 'Cube', 'Gem', 'Quack', 'Cheatmaster', 'Loot Hacker', 'Bounty Hunter', 'Trick or Treat', 'Fortune', 'Cursed', 'Infinite', 'Out of Time'].map(variant => (
                        <button key={variant} onClick={() => setFVariantFilter(variant)} className={chipClass(fVariantFilter === variant)}>
                          {label(variant.toLowerCase())}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-medium mb-2 block">Collection Status</span>
                    <div className="flex flex-wrap gap-1.5">
                      {['All', 'Collected', 'Missing', 'I Need', 'They Need'].map(status => (
                        <button key={status} onClick={() => setFStatusFilter(status)} className={chipClass(fStatusFilter === status)}>
                          {label(status.replace(' ', '_').toLowerCase())}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </section>

            {filteredFriendSprites.length === 0 && (
              <div className="text-center p-8 bg-[#171a21] rounded-2xl border border-slate-800">
                <p className="text-sm text-slate-400 font-medium">No matching Sprites</p>
              </div>
            )}

            {filteredFriendSprites.map(sprite => {
              const friendStatus = activeViewingFriend.sprites[sprite.id] || {};
              const friendMastery = activeViewingFriend.mastery[sprite.id] || {};

              const displayVariant = fVariantFilter === 'All' ? 'base' : fVariantFilter.replace(/\s+/g, '').toLowerCase();
              const validInitialVariant = sprite.variants.includes(displayVariant) ? displayVariant : 'base';
              const hasAnyVariant = variantsList.some(v => friendStatus[v]);
              const isCardMatch = variantsList.some(v => extractionTargets.includes(`${sprite.id}_${v}`) && friendStatus[v]);

              const cardClass = isCardMatch
                ? 'bg-cyan-950/40 border border-cyan-400 animate-pulse'
                : `border bg-slate-900 bg-gradient-to-r to-60% to-transparent ${RARITY_NEON[sprite.rarity]?.card}`;

              const imageBoxClass = `${RARITY_NEON[sprite.rarity]?.frame} ${hasAnyVariant ? RARITY_NEON[sprite.rarity]?.lit : ''}`;

              return (
                <div key={sprite.id} className={`flex items-center gap-4 rounded-2xl p-4 hover:bg-slate-800/80 transition-all ${cardClass}`}>
                  <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl p-1 border transition-all shrink-0 ${imageBoxClass}`}>
                    <img src={sprite.images[validInitialVariant]} loading="lazy" className={`w-full h-full object-contain ${hasAnyVariant ? '' : 'grayscale opacity-50'}`} alt="" />
                  </div>
                  <div className="flex-1 flex flex-col justify-center min-w-0">
                    <div className="flex flex-col mb-2.5">
                      <span className="font-semibold text-base sm:text-lg text-white truncate">{sprite.name}</span>
                      <span className="text-xs text-slate-500">
                        <span className={`font-semibold ${RARITY_TEXT[sprite.rarity]}`}>{sprite.rarity}</span>
                        {validInitialVariant !== 'base' && <> · <span className={VARIANT_INFO[validInitialVariant]?.color}>{label(validInitialVariant)}</span></>}
                        {!ACTIVE_SEASONS.includes(sprite.season) && ' · Vaulted'}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-x-3 gap-y-2">
                      {variantsList.map(v => {
                        if (!sprite.variants.includes(v)) return null;
                        const isLocked = isVariantLocked(sprite.id, v);
                        const isCollected = friendStatus[v];
                        const isMastered = friendMastery[v];
                        if (fStatusFilter === 'Missing' && isCollected) return null;
                        if (fStatusFilter === 'I Need' && (!isCollected || collection[sprite.id]?.[v])) return null;
                        if (fStatusFilter === 'They Need' && (isCollected || !collection[sprite.id]?.[v])) return null;

                        return (
                          <div key={v} className="flex flex-col items-center gap-1">
                            <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border transition-all relative ${dotClass({ variant: v, locked: isLocked, mastered: isMastered, collected: isCollected })}`}>
                              {isLocked ? <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" /> : (
                                <>
                                  {isCollected && <div className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full ${VARIANT_INFO[v]?.bgColor} ${isMastered ? 'opacity-30' : 'opacity-100'}`} />}
                                  {isMastered && <Crown className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 absolute z-10" />}
                                </>
                              )}
                            </div>
                            <span className="text-[10px] text-slate-500 whitespace-nowrap">{v === 'holofoil' ? 'Holo' : v === 'cheatmaster' ? 'Cheat' : v === 'loothacker' ? 'Hacker' : v === 'bountyhunter' ? 'Bounty' : v === 'trickortreat' ? 'TrT' : v === 'outoftime' ? 'Time' : label(v)}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* --- HEADER --- */}
      <header className={`sticky top-0 z-50 bg-slate-950/85 backdrop-blur-md px-4 pb-3 ${Capacitor.getPlatform() === 'ios' ? 'pt-14' : 'pt-3'}`}>
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-cyan-400 via-violet-500 to-pink-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
        <div className="max-w-md mx-auto flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold leading-tight w-fit text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-violet-300 to-pink-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.6)]">Spritedex</h1>
            {user && <p className="text-xs text-slate-500 truncate">@{spriteId}</p>}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {user && (
              <button aria-label="Daily Radar" onClick={() => setShowRadarModal(true)} className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-colors border ${canSweepToday ? 'bg-cyan-400 border-cyan-300 text-slate-950 shadow-[0_0_18px_rgba(34,211,238,0.8)] animate-pulse' : 'bg-slate-900 border-cyan-400/30 text-cyan-300/60 hover:bg-slate-800'}`}>
                <Radar className="w-5 h-5" />
                {!canSweepToday && sweepStreak >= 1 && (<span className="absolute -top-1 -right-1 bg-slate-950 border border-orange-500/70 text-orange-400 text-[10px] font-semibold px-1 rounded-full leading-4">🔥{sweepStreak}</span>)}
              </button>
            )}
            {user && (
              <button aria-label="Your profile" onClick={() => { setCurrentView('profile'); setActiveViewingFriend(null); }} className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors border ${currentView === 'profile' ? 'bg-violet-400 border-violet-300 text-slate-950 shadow-[0_0_16px_rgba(167,139,250,0.8)]' : 'bg-slate-900 border-violet-400/50 text-violet-300 shadow-[0_0_10px_rgba(167,139,250,0.3)] hover:bg-slate-800'}`}>
                <UserIcon className="w-5 h-5" />
              </button>
            )}
            {user && (
              <button aria-label="Black Market" onClick={() => setShowShopModal(true)} className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-900 border border-emerald-400/50 text-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.3)] hover:bg-slate-800 transition-colors">
                <ShoppingBag className="w-5 h-5" />
              </button>
            )}
            <button aria-label="More" onClick={() => setShowMoreMenu(!showMoreMenu)} className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-900 border border-pink-400/50 text-pink-300 shadow-[0_0_10px_rgba(244,114,182,0.3)] hover:bg-slate-800 transition-colors"><MoreHorizontal className="w-5 h-5" /></button>
          </div>
        </div>
        {showMoreMenu && (
          <>
            <div className="fixed inset-0 h-screen" onClick={() => setShowMoreMenu(false)} />
            <div className="absolute right-4 top-full mt-1 w-48 bg-slate-900 border border-slate-800 rounded-2xl p-1.5 shadow-2xl flex flex-col">
              {[
                { name: 'News', Icon: Newspaper, run: () => setShowNewsModal(true) },
                { name: 'Support', Icon: MessageSquare, run: () => { setCurrentView('feedback'); setActiveViewingFriend(null); } },
                { name: 'Settings', Icon: Settings, run: () => setShowSettingsModal(true) },
              ].map(({ name, Icon, run }) => (
                <button key={name} onClick={() => { setShowMoreMenu(false); run(); }} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-slate-800 text-left">
                  <Icon className="w-4 h-4 text-slate-400" /> {name}
                </button>
              ))}
            </div>
          </>
        )}
      </header>

      <main className="flex-1 max-w-md w-full mx-auto p-4 flex flex-col gap-5 pb-24">
        {/* --- SPRITE PET VIEW --- */}
        {currentView === 'pet' && user && isPetEnabledFor(user.uid) && (
          <PetView uid={user.uid} spritesDatabase={SPRITES_DATABASE} collection={collection} playBeep={playBeep} petItems={petItems} petLook={petLook} onEquipPetItem={handleEquipPetItem} onOverlayChange={setPetOverlay} />
        )}

        {/* --- PROFILE VIEW --- */}
        {currentView === 'profile' && user && (
          <div className="flex flex-col gap-5 animate-in fade-in duration-300">
            {renderProfileCard(spriteId, profileData, collection, mastery, user.metadata?.creationTime, true, reputationVouches, user.uid, unlockedMilestones)}
            <div className="bg-[#171a21] rounded-2xl border border-slate-800 p-5 shadow-xl">
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2"><Eye className="w-4 h-4 text-cyan-400" /> Milestone Unlocks</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">Grind Masteries and full collections to automatically unlock prestigious backgrounds for your Profile.</p>
              <div className="space-y-3">
                {MILESTONES.map((stone, idx) => {
                  let isUnlocked = unlockedMilestones.includes(stone.name);
                  let progress = 0;

                  if (stone.isPercent) {
                    const currentRate = stone.type === 'mastery' ? masteryRate : completionRate;
                    if (!isUnlocked) isUnlocked = currentRate >= stone.count;
                    progress = currentRate;
                  } else {
                    if (!isUnlocked) isUnlocked = totalMastered >= stone.count;
                    progress = Math.min(totalMastered, stone.count);
                  }

                  return (
                    <div key={idx} className={`p-3 rounded-xl border ${isUnlocked ? stone.bg : 'bg-black/40 border-slate-800 opacity-60'} flex items-center gap-3 transition-all`}>
                      <div className="w-10 h-10 rounded-full bg-black/40 flex items-center justify-center shrink-0 border border-white/10">{isUnlocked ? <CheckCircle className="w-5 h-5 text-white" /> : <Lock className="w-5 h-5 text-slate-500" />}</div>
                      <div className="flex-1">
                        <span className={`block font-semibold text-sm ${isUnlocked ? 'text-white' : 'text-slate-400'}`}>{stone.name}</span>
                        <span className="block text-[11px] tabular-nums text-slate-500">{stone.isPercent ? `${stone.count}% ${stone.type}` : `${stone.count} Mastered`}</span>
                      </div>
                      {!isUnlocked && (<div className="text-right"><span className="text-xs font-semibold text-slate-500 tabular-nums">{progress} / {stone.count}{stone.isPercent ? '%' : ''}</span></div>)}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* --- MAIN VIEWS (SPRITES / MASTERY) --- */}
        {(currentView === 'sprites' || currentView === 'mastery') && (
          <div className="flex flex-col gap-5 animate-in fade-in duration-300">
            {(currentView === 'sprites' || isMasteryView) && (() => {
              const rate = isMasteryView ? masteryRate : completionRate;
              const done = isMasteryView ? totalMastered : totalCollected;
              return (
                <section className={`sticky ${Capacitor.getPlatform() === 'ios' ? 'top-[108px]' : 'top-[64px]'} z-40 bg-slate-900/95 backdrop-blur-md rounded-2xl px-4 py-3.5 border ${isMasteryView ? 'border-yellow-400/40 shadow-[0_0_18px_rgba(250,204,21,0.2)]' : 'border-cyan-400/40 shadow-[0_0_18px_rgba(34,211,238,0.2)]'}`}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className={`text-3xl font-bold tabular-nums ${isMasteryView ? 'text-yellow-300 drop-shadow-[0_0_10px_rgba(250,204,21,0.7)]' : 'text-cyan-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.7)]'}`}>{rate}%</span>
                    <span className="text-sm text-slate-400 flex items-center gap-1.5">
                      {isMasteryView && <Crown className="w-4 h-4 text-yellow-400" />}
                      {done} of {currentPossibleStatic} {isMasteryView ? 'mastered' : 'collected'}
                    </span>
                  </div>
                  <div className="mt-2.5 h-2 bg-slate-800 rounded-full">
                    <div className={`h-full rounded-full transition-all duration-300 bg-gradient-to-r ${isMasteryView ? 'from-yellow-300 via-amber-400 to-orange-500 shadow-[0_0_12px_rgba(251,191,36,0.8)]' : 'from-cyan-400 via-violet-500 to-pink-500 shadow-[0_0_12px_rgba(168,85,247,0.8)]'}`} style={{ width: `${rate}%` }} />
                  </div>
                </section>
              );
            })()}

            {/* --- FILTER & SEARCH SECTION --- */}
            <section className="flex flex-col gap-2">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                  <input type="text" placeholder="Search sprites..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className={`w-full bg-slate-900 border border-slate-700 rounded-full pl-10 pr-3 py-2 ${responsiveInputSizeClass} text-white focus:outline-none focus:border-cyan-500`} />
                </div>
                <button onClick={() => setShowFilters(!showFilters)} className={`px-4 flex items-center gap-2 rounded-full text-sm font-medium transition-colors border ${showFilters ? 'bg-cyan-400 border-cyan-300 text-slate-950 shadow-[0_0_14px_rgba(34,211,238,0.6)]' : 'bg-slate-900 border-cyan-400/50 text-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.25)] hover:bg-slate-800'}`}>
                  <Filter className="w-4 h-4" /> Filters {showFilters ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              {showFilters && (
                <div className="flex flex-col gap-4 mt-3 pt-3 border-t border-slate-800/80 animate-in slide-in-from-top-2">
                  <div>
                    <span className="text-xs text-slate-500 font-medium mb-2 block">Sort By</span>
                    <div className="flex flex-wrap gap-1.5">
                      {['A-Z', 'Z-A', 'Rarity (High to Low)', 'Rarity (Low to High)'].map(sort => (
                        <button key={sort} onClick={() => setSortBy(sort)} className={chipClass(sortBy === sort)}>
                          {sort === 'A-Z' ? "Alphabetical (A-Z)" : sort === 'Z-A' ? "Alphabetical (Z-A)" : sort === 'Rarity (High to Low)' ? "Rarity (High to Low)" : "Rarity (Low to High)"}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-medium mb-2 block">Season Filter</span>
                    <div className="flex flex-wrap gap-1.5">
                      {['All', 'C7S3', 'C7S4', 'C7MS', 'C8S1'].map(season => (
                        <button key={season} onClick={() => handleSeasonFilterChange(season)} className={chipClass(seasonFilter === season)}>
                          {season === 'All' ? 'All Seasons' : SEASON_LABELS[season]}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-medium mb-2 block">Rarity</span>
                    <div className="flex flex-wrap gap-1.5">
                      {['All', 'Mythic', 'Legendary', 'Epic', 'Rare', 'Unknown'].map(rarity => (
                        <button key={rarity} onClick={() => setRarityFilter(rarity)} className={chipClass(rarityFilter === rarity)}>
                          {label(rarity.toLowerCase())}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-medium mb-2 block">Variant Type</span>
                    <div className="flex flex-wrap gap-1.5">
                      {['All', 'Base', 'Gold', 'Gummy', 'Galaxy', 'Holofoil', 'Cube', 'Gem', 'Quack', 'Cheatmaster', 'Loot Hacker', 'Bounty Hunter', 'Trick or Treat', 'Fortune', 'Cursed', 'Infinite', 'Out of Time'].map(variant => (
                        <button key={variant} onClick={() => setVariantFilter(variant)} className={chipClass(variantFilter === variant)}>
                          {label(variant.toLowerCase())}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-medium mb-2 block">Collection Status</span>
                    <div className="flex flex-wrap gap-1.5">
                      {statusChips(isMasteryView).map(status => (
                        <button key={status} onClick={() => setStatusFilter(status)} className={chipClass(statusFilter === status)}>
                          {label(status.toLowerCase())}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </section>

            <section className="flex flex-col">
              {filteredSprites.length === 0 && (() => {
                const empty = emptyListMessage({ isMasteryView, status: statusFilter, search: searchQuery, seasonFilter, sprites: SPRITES_DATABASE, collection });
                return (
                  <div className="text-center p-8 bg-[#171a21] rounded-2xl border border-slate-800">
                    <Crown className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                    <p className="text-sm sm:text-base text-slate-400 font-medium">{empty.title}</p>
                    <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-xs mx-auto leading-relaxed">{empty.hint}</p>
                  </div>
                );
              })()}
              <div className="flex flex-col gap-2.5 animate-in fade-in duration-300">
                {filteredSprites.map(sprite => {
                  const validInitialVariant = cardVariant({ sprite, variantFilter, variantOrder: variantsList, isMasteryView, status: statusFilter, collection, mastery });
                  const hasAnyVariant = variantsList.some(v => collection[sprite.id]?.[v]);
                  return (
                    <div key={sprite.id} onClick={() => setSelectedSprite({ id: sprite.id, variant: validInitialVariant })} className={`flex items-center gap-4 rounded-2xl p-4 border bg-slate-900 bg-gradient-to-r to-60% to-transparent hover:brightness-125 transition cursor-pointer ${RARITY_NEON[sprite.rarity]?.card}`}>
                      <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl p-1.5 shrink-0 border transition-all ${RARITY_NEON[sprite.rarity]?.frame} ${hasAnyVariant ? RARITY_NEON[sprite.rarity]?.lit : ''}`}>
                        <img src={sprite.images[validInitialVariant]} loading="lazy" className={`w-full h-full object-contain ${hasAnyVariant ? '' : 'grayscale opacity-50'}`} alt="" />
                      </div>
                      <div className="flex-1 flex flex-col justify-center min-w-0">
                        <div className="flex flex-col mb-3">
                          <span className="font-semibold text-base sm:text-lg text-white truncate">{sprite.name}</span>
                          <span className="text-xs text-slate-500">
                            <span className={`font-semibold ${RARITY_TEXT[sprite.rarity]}`}>{sprite.rarity}</span>
                            {validInitialVariant !== 'base' && <> · <span className={VARIANT_INFO[validInitialVariant]?.color}>{label(validInitialVariant)}</span></>}
                            {!ACTIVE_SEASONS.includes(sprite.season) && ' · Vaulted'}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-x-3 gap-y-2">
                          {variantsList.map(v => {
                            if (!sprite.variants.includes(v)) return null;
                            const isLocked = isVariantLocked(sprite.id, v); const isCollected = collection[sprite.id]?.[v]; const isMastered = mastery[sprite.id]?.[v];
                            if (!showDot({ isMasteryView, status: statusFilter, collected: isCollected, mastered: isMastered })) return null;
                            return (
                              <div key={v} className="flex flex-col items-center gap-1">
                                <div onContextMenu={(e) => e.preventDefault()} onMouseDown={(e) => handleDotPressStart(e, sprite.id, v)} onMouseUp={handleDotPressEnd} onMouseLeave={handleDotPressEnd} onTouchStart={(e) => handleDotPressStart(e, sprite.id, v)} onTouchEnd={handleDotPressEnd} onClick={(e) => e.stopPropagation()} className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border-2 transition-all duration-300 relative select-none cursor-pointer ${activeHoldId === `${sprite.id}_${v}` ? 'scale-[1.3] ring-2 ring-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.8)]' : ''} ${dotClass({ variant: v, locked: isLocked, mastered: isMasteryView && isMastered, collected: isCollected, held: activeHoldId === `${sprite.id}_${v}` })}`}>
                                  {isLocked ? <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" /> : (<>{isCollected && <div className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full ${VARIANT_INFO[v]?.bgColor} ${(isMasteryView && isMastered) ? 'opacity-30' : 'opacity-100'}`} />}{isMasteryView && isMastered && <Crown className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 absolute z-10" />}</>)}
                                </div>
                                <span className="text-[10px] text-slate-500 whitespace-nowrap">{v === 'holofoil' ? 'Holo' : v === 'cheatmaster' ? 'Cheat' : v === 'loothacker' ? 'Hacker' : v === 'bountyhunter' ? 'Bounty' : v === 'trickortreat' ? 'TrT' : v === 'outoftime' ? 'Time' : label(v)}</span>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          </div>
        )}

        {/* --- COMMS VIEW --- */}
        {currentView === 'comms' && (
          <div className="flex flex-col gap-4 animate-in fade-in duration-300">
            {hasUnreadReplies && (
              <div onClick={clearUnreadReplies} className="bg-indigo-900/80 border border-indigo-400 shadow-[0_0_14px_rgba(129,140,248,0.22)] p-3 rounded-xl flex items-center justify-between animate-pulse cursor-pointer">
                <span className="text-xs font-semibold text-white flex items-center gap-2"><MessageSquare className="w-5 h-5 text-indigo-300" /> New Replies Received!</span>
                <button className="text-indigo-300 hover:text-white bg-black/40 rounded-full p-1"><X className="w-4 h-4" /></button>
              </div>
            )}
            <section className="bg-gradient-to-br from-indigo-900/40 to-blue-900/20 border border-indigo-500/50 shadow-[0_0_14px_rgba(129,140,248,0.22)] rounded-2xl p-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-[50px] pointer-events-none" />
              <div className="flex justify-between items-start relative z-10">
                <div>
                  <div className="flex items-center gap-3 mb-1"><Radio className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-400" /><h2 className="text-xl sm:text-2xl font-semibold text-indigo-400">Comms</h2></div>
                  <p className="text-xs text-indigo-300/80 font-medium">Global Live Feed</p>
                </div>
                <button onClick={() => setShowCreatePost(true)} className="bg-indigo-600 hover:bg-indigo-500 text-white p-3 rounded-xl transition-all"><MessageSquare className="w-5 h-5" /></button>
              </div>
            </section>
            <div className="flex flex-col gap-2">
              <div className="flex bg-[#171a21] rounded-xl border border-slate-800 p-1">
                <button onClick={() => setCommsFilter('general')} className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors ${commsFilter === 'general' ? 'bg-indigo-900/40 text-indigo-400 border border-indigo-500/30 shadow-[0_0_14px_rgba(129,140,248,0.22)]' : 'text-slate-500 hover:text-slate-300'}`}>General</button>
                <button onClick={() => setCommsFilter('trade')} className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors ${commsFilter === 'trade' ? 'bg-cyan-900/40 text-cyan-400 border border-cyan-500/30 shadow-[0_0_14px_rgba(34,211,238,0.22)]' : 'text-slate-500 hover:text-slate-300'}`}>Trades</button>
                <button onClick={() => setCommsFilter('squad')} className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors ${commsFilter === 'squad' ? 'bg-blue-900/40 text-blue-300 border border-blue-400/40 shadow-[0_0_14px_rgba(96,165,250,0.25)]' : 'text-slate-500 hover:text-slate-300'}`}>Squad</button>
                <button onClick={() => setCommsFilter('mine')} className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors relative ${commsFilter === 'mine' ? 'bg-purple-900/40 text-purple-400 border border-purple-500/30 shadow-[0_0_14px_rgba(192,132,252,0.22)]' : 'text-slate-500 hover:text-slate-300'}`}>
                  My Posts
                  {hasUnreadReplies && <div className="absolute top-1.5 right-2 sm:right-6 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse border border-[#171a21]"></div>}
                </button>
              </div>

              {commsFilter === 'trade' && (
                <div className="flex justify-end animate-in fade-in zoom-in-95 duration-200">
                  <button
                    onClick={() => setShowPerfectOnly(!showPerfectOnly)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-semibold transition-all ${showPerfectOnly
                      ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/50'
                      : 'bg-[#171a21] text-slate-500 border border-slate-800 hover:text-slate-400'
                      }`}
                  >
                    <Target className="w-3 h-3" /> Perfect Matches Only
                  </button>
                </div>
              )}
            </div>
            <section className="flex flex-col gap-3">
              {displayedComms.length === 0 ? (
                <div className="text-center p-8 bg-[#171a21] rounded-2xl border border-slate-800 mt-4">
                  <Radio className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                  <p className="text-sm text-slate-400 font-medium">
                    {commsFilter === 'squad' ? "Nothing from your Squad right now." : showPerfectOnly && commsFilter === 'trade' ? "No perfect matches right now." : "No transmissions found."}
                  </p>
                </div>
              ) : (
                displayedComms.map(post => {
                  const currentLikes = post.likes || []; const isLiked = currentLikes.includes(user.uid); const isOwnPost = post.authorId === user.uid;
                  const isFriend = friendsList.some(f => f.uid === post.authorId); const requestSent = sentRequests.some(r => r.receiverId === post.authorId);

                  // --- PERFECT TRADE DETECTOR ---
                  let isPerfectTrade = false;
                  if (post.type === 'trade' && post.lookingFor && post.offering && !isOwnPost) {
                    const lfId = post.lookingFor.split('_')[0];
                    const lfVar = post.lookingFor.split('_')[1];
                    const offId = post.offering.split('_')[0];
                    const offVar = post.offering.split('_')[1];

                    const iHaveWhatTheyWant = collection[lfId]?.[lfVar] === true;
                    const iNeedWhatTheyOffer = !collection[offId]?.[offVar];

                    if (iHaveWhatTheyWant && iNeedWhatTheyOffer) {
                      isPerfectTrade = true;
                    }
                  }

                  // Dynamically pull the active aura if it is the current user's post (for live testing)
                  const activeAuraKey = isOwnPost ? profileData.activeAura : post.authorAura;
                  const activeTitleId = isOwnPost ? profileData.activeTitle : post.authorTitle;
                  const auraObj = activeAuraKey ? AURA_DICTIONARY[activeAuraKey] : null;

                  // Check if this specific post has new replies the user hasn't seen
                  const hasNewReplies = isOwnPost && (post.replyCount || 0) > (readThreadCounts[post.id] || 0);

                  return (
                    <div key={post.id} className={`relative rounded-2xl transition-all duration-500 overflow-hidden ${isPerfectTrade ? 'border border-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.22)] bg-emerald-950/20 p-4' : auraObj ? (auraObj.isAnimated ? `p-[2px] ${auraObj.profileGlow}` : `border ${auraObj.profileGlow} ${auraObj.profileBg} p-4`) : 'bg-[#171a21] border border-slate-800 p-4 shadow-sm hover:border-slate-700'}`}>

                      {isPerfectTrade && (
                        <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[11px] font-semibold px-3 py-1 rounded-bl-xl z-20 shadow-md flex items-center gap-1">
                          <Target className="w-3 h-3" /> Perfect Trade
                        </div>
                      )}

                      {/* Animated Spinner Background */}
                      {auraObj?.isAnimated && (
                        <div className={`absolute inset-[-150%] animate-[spin_4s_linear_infinite] ${auraObj.spinnerClass} pointer-events-none z-0`} />
                      )}

                      <div className={auraObj ? `relative rounded-[14px] p-4 h-full w-full z-10 ${auraObj.profileBg}` : 'h-full w-full relative z-10'}>
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex items-center gap-3 sm:gap-4">
                            <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shrink-0 overflow-hidden transition-all ${auraObj ? `bg-black ${auraObj.ring}` : 'bg-indigo-950 border border-indigo-500/50 text-indigo-400'}`}>
                              {post.authorAvatar ? (
                                <img src={SPRITES_DATABASE.find(s => s.id === post.authorAvatar.split('_')[0])?.images[post.authorAvatar.split('_')[1]]} className="w-10 h-10 sm:w-11 sm:h-11 object-contain drop-shadow-md" alt="" />
                              ) : (
                                <span className="font-semibold text-lg sm:text-xl">{post.authorSpriteId?.charAt(0)}</span>
                              )}
                            </div>
                            <div className="flex flex-col">
                              <div className="flex items-center gap-2">
                                {/* Glowing Username */}
                                <span className={`block text-base sm:text-lg font-semibold transition-all ${auraObj ? auraObj.text : 'text-white'}`}>@{post.authorSpriteId}</span>
                                {!isOwnPost && (isFriend ? (<span className="text-[11px] font-semibold px-2 py-0.5 bg-slate-800 text-slate-400 rounded flex items-center gap-0.5"><Check className="w-3 h-3" /> Squad</span>) : requestSent ? (<span className="text-[11px] font-semibold px-2 py-0.5 bg-indigo-900/40 text-indigo-400 rounded border border-indigo-500/30">Pending</span>) : (<button onClick={() => handleQuickAddFriend(post.authorId, post.authorSpriteId)} className="text-[11px] font-semibold px-2 py-0.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded shadow flex items-center gap-0.5 transition-colors"><Plus className="w-3 h-3" /> Squad</button>))}
                              </div>
                              <TitleTag id={activeTitleId} />
                              <span className="block text-[11px] sm:text-xs tabular-nums text-slate-500 mt-0.5">{timeAgo(post.timestamp)}</span>
                            </div>
                          </div>
                          <div className="relative">
                            <button onClick={() => setActiveMenuId(activeMenuId === post.id ? null : post.id)} className="p-1 text-slate-500 hover:text-white rounded-md hover:bg-slate-800"><MoreHorizontal className="w-5 h-5" /></button>
                            {activeMenuId === post.id && (
                              <div className="absolute right-0 mt-1 w-36 bg-slate-900 border border-slate-700 rounded-xl shadow-xl z-20 overflow-hidden animate-in fade-in zoom-in-95">
                                {!isOwnPost && (
                                  <button onClick={() => { setActiveMenuId(null); inspectFriendLibrary({ uid: post.authorId, spriteId: post.authorSpriteId }); }} className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-cyan-400 hover:bg-cyan-950 transition-colors border-b border-slate-800">
                                    <UserIcon className="w-4 h-4" /> View Profile
                                  </button>
                                )}
                                {isOwnPost ? (
                                  <>
                                    <button onClick={() => handleEditPost(post)} className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"><Edit3 className="w-4 h-4" /> Edit</button>
                                    <button onClick={() => handleDeletePost(post.id)} className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-red-400 hover:bg-red-950 hover:text-red-300 transition-colors border-t border-slate-800"><Trash2 className="w-4 h-4" /> Delete</button>
                                  </>
                                ) : (
                                  <>
                                    <button onClick={() => handleReportPost(post.id)} className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-amber-400 hover:bg-amber-950 transition-colors"><Flag className="w-4 h-4" /> Report</button>
                                    <button onClick={() => handleBlockUser(post.authorId, post.authorSpriteId)} className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-red-400 hover:bg-red-950 transition-colors border-t border-slate-800"><UserMinus className="w-4 h-4" /> Block User</button>
                                    {spriteId?.toLowerCase() === 'imbearkat' && (
                                      <button onClick={() => handleDeletePost(post.id)} className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-red-400 hover:bg-red-950 hover:text-red-300 transition-colors border-t border-slate-800"><Trash2 className="w-4 h-4" /> Delete (Admin)</button>
                                    )}
                                  </>
                                )}

                              </div>
                            )}
                          </div>
                        </div>
                        {post.type === 'trade' && (post.lookingFor || post.offering) && (
                          <div className="flex gap-2 mb-3 bg-black/40 p-2 rounded-xl border border-slate-800/80">
                            {post.lookingFor && post.lookingFor.includes('_') && (
                              <div className="flex-1 flex items-center gap-2 bg-cyan-950/20 border border-cyan-500/20 rounded-lg p-2"><img src={SPRITES_DATABASE.find(s => s.id === post.lookingFor.split('_')[0])?.images[post.lookingFor.split('_')[1]]} className="w-8 h-8 object-contain shrink-0" alt="" /><div className="flex flex-col min-w-0"><span className="text-[10px] font-semibold text-cyan-500">Looking For</span><span className="text-[11px] font-medium text-white truncate">{SPRITES_DATABASE.find(s => s.id === post.lookingFor.split('_')[0])?.name}</span></div></div>
                            )}
                            {post.offering && post.offering.includes('_') && (
                              <div className="flex-1 flex items-center gap-2 bg-emerald-950/20 border border-emerald-500/20 rounded-lg p-2"><img src={SPRITES_DATABASE.find(s => s.id === post.offering.split('_')[0])?.images[post.offering.split('_')[1]]} className="w-8 h-8 object-contain shrink-0" alt="" /><div className="flex flex-col min-w-0"><span className="text-[10px] font-semibold text-emerald-500">Offering</span><span className="text-[11px] font-medium text-white truncate">{SPRITES_DATABASE.find(s => s.id === post.offering.split('_')[0])?.name}</span></div></div>
                            )}
                          </div>
                        )}
                        {post.text && <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap break-words">{post.text}</p>}

                        {/* --- ACTIONS BAR --- */}
                        <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <button onClick={() => handleToggleLike(post.id, currentLikes)} className={`flex items-center gap-1.5 text-xs font-medium transition-colors ${isLiked ? 'text-cyan-400' : 'text-slate-500 hover:text-slate-400'}`}>
                              <Zap className={`w-4 h-4 ${isLiked ? 'fill-cyan-400' : ''}`} />
                              <span>{currentLikes.length}</span>
                            </button>
                            <button
                              onClick={() => {
                                if (expandedPostId === post.id) {
                                  setExpandedPostId(null);
                                } else {
                                  setExpandedPostId(post.id);
                                  setReplyText("");
                                  // Mark thread as read in local storage
                                  const newCounts = { ...readThreadCounts, [post.id]: post.replyCount || 0 };
                                  setReadThreadCounts(newCounts);
                                  localStorage.setItem('spritedex_thread_counts', JSON.stringify(newCounts));
                                }
                              }}
                              className={`flex items-center gap-1.5 text-xs font-medium transition-colors relative ${expandedPostId === post.id ? 'text-indigo-400' : hasNewReplies ? 'text-red-400' : 'text-slate-500 hover:text-slate-400'}`}
                            >
                              <div className="relative">
                                <MessageSquare className="w-4 h-4" />
                                {hasNewReplies && <div className="absolute -top-1 -right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse border border-[#151722]"></div>}
                              </div>
                              <span>{post.replyCount || 0}</span>
                              {hasNewReplies && <span className="text-[11px] font-semibold text-red-500 ml-1 bg-red-950/50 px-1.5 py-0.5 rounded border border-red-500/30">New</span>}
                            </button>
                          </div>
                          {expandedPostId === post.id && (
                            <span className="text-[11px] tabular-nums text-indigo-400 font-medium">Thread Open</span>
                          )}
                        </div>

                        {/* --- SUBCOLLECTION REPLIES THREAD --- */}
                        {expandedPostId === post.id && (
                          <div className="mt-4 pt-4 border-t border-slate-800/60 flex flex-col gap-3 animate-in fade-in duration-200">
                            {activeReplies.length === 0 ? (
                              <p className="text-[11px] text-slate-500 text-center py-2">No replies yet. Start the conversation!</p>
                            ) : (
                              <div className="flex flex-col gap-2.5 max-h-60 overflow-y-auto pr-1">
                                {activeReplies.filter(reply => !blockedUsers.some(b => (b.uid || b) === reply.authorId)).map((reply) => {
                                  const isOwnReply = reply.authorId === user.uid;
                                  const replyAura = reply.authorAura ? AURA_DICTIONARY[reply.authorAura] : null;

                                  return (
                                    <div key={reply.id} className="bg-black/40 border border-slate-800/80 rounded-xl p-2.5 flex items-start gap-2.5">
                                      <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 overflow-hidden ${replyAura ? `bg-black ${replyAura.ring}` : 'bg-indigo-950/60 border border-indigo-500/30 text-indigo-400'}`}>
                                        {reply.authorAvatar ? (
                                          <img src={SPRITES_DATABASE.find(s => s.id === reply.authorAvatar.split('_')[0])?.images[reply.authorAvatar.split('_')[1]]} className="w-6 h-6 object-contain" alt="" />
                                        ) : (
                                          <span className="text-[11px] font-semibold">{reply.authorSpriteId?.charAt(0)}</span>
                                        )}
                                      </div>
                                      <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between">
                                          <div className="flex items-center gap-1.5">
                                            <span className={`text-[11px] font-semibold ${replyAura ? replyAura.text : 'text-slate-200'}`}>@{reply.authorSpriteId}</span>
                                            <TitleTag id={isOwnReply ? profileData.activeTitle : reply.authorTitle} />
                                            <span className="text-[11px] tabular-nums text-slate-600">{timeAgo(reply.timestamp)}</span>
                                          </div>
                                          {(isOwnReply || spriteId?.toLowerCase() === 'imbearkat') && (
                                            <button onClick={() => handleDeleteReply(post.id, reply.id)} className="text-slate-600 hover:text-red-400 p-0.5 transition-colors">
                                              <Trash2 className="w-3 h-3" />
                                            </button>
                                          )}
                                        </div>
                                        <p className="text-xs text-slate-300 mt-0.5 whitespace-pre-wrap break-words leading-relaxed">{reply.text}</p>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            )}

                            {/* --- TRANSMIT INPUT --- */}
                            <div className="flex gap-2 mt-1">
                              <input
                                type="text"
                                value={replyText}
                                onChange={(e) => setReplyText(e.target.value.substring(0, 150))}
                                placeholder="Transmit reply..."
                                className={`flex-1 bg-black/60 border border-slate-700 rounded-xl px-3 py-2 ${inputSizeClass} text-white focus:outline-none focus:border-indigo-500`}
                                onKeyDown={(e) => e.key === 'Enter' && handleReplySubmit(post.id, post.authorId)}
                              />
                              <button
                                onClick={() => handleReplySubmit(post.id, post.authorId)}
                                disabled={!replyText.trim() || isSubmittingReply}
                                className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white px-4 py-2 rounded-xl text-[11px] sm:text-xs font-semibold transition-colors shrink-0"
                              >
                                {isSubmittingReply ? "..." : "Send"}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}

              {/* Only show Load More if the raw database query hit the limit */}
              {rawFetchedCount >= (commsFilter === 'squad' ? Math.max(postLimit, 100) : postLimit) && (
                <button
                  onClick={() => setPostLimit(prev => prev + 20)}
                  className="w-full py-3 mt-2 bg-indigo-950/40 hover:bg-indigo-900/60 border border-indigo-500/30 shadow-[0_0_14px_rgba(129,140,248,0.22)] text-indigo-400 font-semibold rounded-xl transition-colors"
                >
                  Load Older Transmissions
                </button>
              )}
            </section>
          </div>
        )}
        {/* --- FRIENDS TAB VIEW --- */}
        {currentView === 'friends' && (
          <div className="flex flex-col gap-4 animate-in fade-in duration-300">
            <section className="bg-gradient-to-br from-indigo-900/40 to-blue-900/20 border border-indigo-500/50 shadow-[0_0_14px_rgba(129,140,248,0.22)] rounded-2xl p-5"><div className="flex items-center gap-3 mb-2"><Users className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-400" /><h2 className="text-xl sm:text-2xl font-semibold text-indigo-400">Sprite Squad</h2></div></section>
            <section className="bg-[#171a21] rounded-2xl border border-slate-800 p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between"><h3 className="text-sm font-semibold text-cyan-400 flex items-center gap-2"><Target className="w-4 h-4 sm:w-5 sm:h-5" /> Extraction Targets</h3><span className="text-[11px] sm:text-xs text-slate-500 font-medium">{extractionTargets.filter(Boolean).length} / {profileData.unlockedTargetSlot ? 4 : 3}</span></div>
              <div className="flex gap-2">{[0, 1, 2].concat(profileData.unlockedTargetSlot ? [3] : []).map(index => renderTargetSlot(extractionTargets[index], index))}</div>
            </section>
            <PetLeaderboard viewerUid={user?.uid} ownerUid={user?.uid} ownerName={spriteId} friends={friendsList} blocked={blockedUsers} spritesDatabase={SPRITES_DATABASE} emptyText="Nobody in your Squad has raised a pet yet. Adopt one from the Pet tab to take first place." />
            <section className="bg-[#171a21] rounded-2xl border border-slate-800 p-4">
              {!showAddFriendInput ? (
                <button onClick={() => setShowAddFriendInput(true)} className="w-full flex items-center justify-center gap-2 bg-indigo-900/40 hover:bg-indigo-900/60 border border-indigo-500/50 shadow-[0_0_14px_rgba(129,140,248,0.22)] text-indigo-400 py-3 rounded-xl font-semibold transition-colors"><Plus className="w-5 h-5" /> Add Friend</button>
              ) : (
                <div className="animate-in fade-in zoom-in-95">
                  <div className="flex items-center justify-between mb-3"><h3 className="text-sm font-semibold text-slate-400">Add Friend</h3><button onClick={() => { setShowAddFriendInput(false); setFriendSearchQuery(''); setFriendSearchResult(null); setFriendSearchStatus(''); }} className="text-slate-500 hover:text-white"><X className="w-4 h-4" /></button></div>
                  <div className="flex gap-2"><div className="relative flex-1"><Search className="w-4 h-4 sm:w-5 sm:h-5 text-slate-500 absolute left-3 top-3" /><input type="text" value={friendSearchQuery} onChange={(e) => setFriendSearchQuery(e.target.value)} placeholder="Search Sprite ID..." className={`w-full bg-black border border-slate-800 rounded-xl pl-9 sm:pl-10 pr-3 py-2 ${responsiveInputSizeClass} text-white focus:outline-none focus:border-indigo-500`} /></div><button onClick={handleSearchFriend} className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 rounded-xl transition-colors"><Search className="w-5 h-5" /></button></div>
                  {friendSearchStatus === 'searching' && <p className="text-sm text-slate-400 mt-3">Searching...</p>}
                  {friendSearchStatus === 'not-found' && <p className="text-sm text-red-400 mt-3 font-medium">Sprite ID not found.</p>}
                  {friendSearchStatus === 'found' && friendSearchResult && (<div className="mt-4 p-3 bg-indigo-950/30 border border-indigo-500/30 shadow-[0_0_14px_rgba(129,140,248,0.22)] rounded-xl flex justify-between items-center animate-in zoom-in-95"><span className="text-base sm:text-lg font-medium text-white">@{friendSearchResult.spriteId}</span><button onClick={handleSendFriendRequest} className="bg-indigo-500 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-white flex items-center gap-1 hover:bg-indigo-400"><UserPlus className="w-4 h-4" /> Request</button></div>)}
                </div>
              )}
            </section>
            {sentRequests.length > 0 && (
              <section className="bg-slate-900/50 rounded-2xl border border-slate-800 p-4"><h3 className="text-sm font-semibold text-slate-400 mb-3">Sent Requests</h3>{sentRequests.map(req => (<div key={req.id} className="flex justify-between items-center bg-black/40 p-3 rounded-lg border border-slate-800 mb-2"><span className="text-sm sm:text-base font-medium text-slate-300">To: @{req.receiverSpriteId}</span><button onClick={() => cancelFriendRequest(req.id)} className="bg-red-900/40 border border-red-800/50 px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold text-red-400"><XCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 inline" /> Cancel</button></div>))}</section>
            )}
            {pendingRequests.length > 0 && (
              <section className="bg-indigo-950/20 rounded-2xl border border-indigo-500/30 shadow-[0_0_14px_rgba(129,140,248,0.22)] p-4"><h3 className="text-sm font-semibold text-indigo-400 mb-3">Incoming Requests</h3>{pendingRequests.map(req => (<div key={req.id} className="flex justify-between items-center bg-black/40 p-3 rounded-lg border border-slate-800 mb-2"><span className="text-sm sm:text-base font-medium text-white">@{req.senderSpriteId}</span><button onClick={() => acceptFriendRequest(req)} className="bg-emerald-600 px-4 py-2 rounded-lg text-[11px] sm:text-xs font-semibold text-white"><Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 inline" /> Accept</button></div>))}</section>
            )}
            <section className="bg-[#171a21] rounded-2xl border border-slate-800 p-4">
              <div className="flex items-center justify-between mb-3"><h3 className="text-sm font-semibold text-slate-400">Sprite Squad ({richFriends.length})</h3></div>
              <div className="flex flex-col gap-2 mb-4"><div className="relative w-full"><Search className="w-4 h-4 text-indigo-500/70 absolute left-3 top-3" /><input type="text" placeholder="Search Squad..." value={squadSearchQuery} onChange={(e) => setSquadSearchQuery(e.target.value)} className={`w-full bg-black/50 border border-slate-800 rounded-xl pl-9 pr-3 py-2 ${inputSizeClass} text-white focus:outline-none focus:border-indigo-500`} /></div></div>
              {filteredSquad.length === 0 ? (
                <div className="text-center py-6"><Users className="w-10 h-10 sm:w-12 sm:h-12 text-slate-700 mx-auto mb-3" /><p className="text-sm text-slate-500 font-medium">No Squad Members Found</p></div>
              ) : (
                <div className="flex flex-col gap-2">
                  {filteredSquad.map((friend, index) => {
                    const matchFound = isMutualMatch(friend);
                    const cardClass = matchFound ? "bg-cyan-950/40 border border-cyan-400" : "bg-slate-900 border border-slate-800/80";
                    const friendColCount = Math.round((friend.completionRate / 100) * totalPossibleStatic);
                    const friendMastCount = Math.round((friend.masteryRate / 100) * totalPossibleStatic);
                    const milestone = getUnlockedMilestone(friendColCount, friendMastCount, friend.unlockedMilestones);
                    const nameColor = milestone ? milestone.textColor : "text-slate-500";
                    return (
                      <div key={index} className={`p-3 rounded-xl flex items-center justify-between transition-all duration-300 ${cardClass}`}>
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[11px] sm:text-xs font-semibold ${matchFound ? 'bg-cyan-900/50 border-cyan-400 text-cyan-400' : 'bg-indigo-900/50 border-indigo-500/50 text-indigo-400'}`}>#{index + 1}</div>
                          <div className="flex flex-col">
                            <span className={`text-sm sm:text-base font-medium flex items-center gap-1 ${nameColor}`}>@{friend.spriteId || 'Unknown'}</span>
                            {matchFound ? (<span className="text-[11px] sm:text-[11px] font-semibold text-cyan-400 tabular-nums mt-0.5 animate-pulse flex items-center gap-1"><Target className="w-3 h-3" /> Extraction Match</span>) : (<span className="text-[11px] sm:text-[11px] font-semibold text-indigo-400 tabular-nums">{friend.completionRate}% COMPLETE</span>)}
                          </div>
                        </div>
                        <div className="flex items-center gap-2"><button onClick={() => inspectFriendLibrary(friend)} className={`text-[11px] sm:text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${matchFound ? 'bg-cyan-900/40 text-cyan-300 border-cyan-500/50 shadow-[0_0_14px_rgba(34,211,238,0.22)]' : 'bg-indigo-900/40 text-indigo-300 border-indigo-500/30'}`}>View</button><button onClick={() => setShowUnfriendConfirm(friend)} className="text-slate-500 hover:text-red-400 p-1.5 rounded-lg hover:bg-red-950/30 transition-colors"><UserMinus className="w-4 h-4 sm:w-5 sm:h-5" /></button></div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        )}

        {/* --- SUPPORT / DISCORD TAB VIEW --- */}
        {currentView === 'feedback' && (
          <section className="flex flex-col gap-4 animate-in fade-in duration-300 pt-2">
            <div className="bg-[#171a21] border border-emerald-500/40 shadow-[0_0_14px_rgba(52,211,153,0.22)] rounded-2xl p-5">
              <h3 className="text-xl sm:text-2xl font-semibold text-emerald-400 mb-2">Support & Feedback</h3>
              <p className="text-sm sm:text-base text-slate-400 mb-6">Found a bug or have a suggestion? Send a direct transmission to the developer.</p>
              <form onSubmit={handleFeedbackSubmit} className="flex flex-col gap-3">
                <textarea value={feedbackText} onChange={(e) => setFeedbackText(e.target.value)} placeholder="Describe your issue or feedback..." className={`w-full bg-black/50 border border-slate-800 rounded-xl p-3 text-sm sm:text-base text-white focus:outline-none focus:border-emerald-500 min-h-[120px] resize-y ${inputSizeClass}`} required />
                <button type="submit" disabled={feedbackStatus === 'submitting'} className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:hover:bg-emerald-600 text-white font-semibold py-3 rounded-xl transition-colors">
                  {feedbackStatus === 'submitting' ? 'Sending...' : feedbackStatus === 'success' ? <><CheckCircle className="w-5 h-5" /> Sent!</> : <><Mail className="w-5 h-5" /> Send Feedback</>}
                </button>
              </form>
            </div>

            {/* --- DISCORD COMMUNITY CARD --- */}
            <div className="bg-gradient-to-r from-indigo-900/40 via-blue-900/30 to-slate-900 border border-indigo-500/50 shadow-[0_0_14px_rgba(129,140,248,0.22)] rounded-2xl p-5 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-indigo-950/80 rounded-full border border-indigo-400 flex items-center justify-center mb-3"><MessageSquare className="w-6 h-6 text-indigo-400" /></div>
              <h4 className="text-lg font-semibold text-white mb-1">Join The Discord Network</h4>
              <p className="text-sm text-slate-300 mb-5">Connect with other hunters, coordinate trades, and get live leak bot updates in our official Discord server.</p>
              <a href="https://discord.gg/J3E3fGvEtw" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 px-6 rounded-xl text-xs sm:text-sm transition-all shadow-lg w-full">Join Discord</a>
            </div>

            {/* --- APPLE APP STORE CARD --- */}
            <div className="bg-gradient-to-r from-sky-900/40 via-blue-900/30 to-slate-900 border border-sky-500/50 rounded-2xl p-5 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-sky-950/80 rounded-full border border-sky-400 flex items-center justify-center mb-3"><Smartphone className="w-6 h-6 text-sky-400" /></div>
              <h4 className="text-lg font-semibold text-white mb-1">Spritedex is on iOS!</h4>
              <p className="text-sm text-slate-300 mb-5">Download the native iOS app directly on your iPhone or iPad.</p>
              <a href="https://apps.apple.com/us/app/the-spritedex/id6801018921" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-500 text-white font-semibold py-3 px-6 rounded-xl text-xs sm:text-sm transition-all shadow-lg w-full">Download on the App Store</a>
            </div>

            {/* --- GOOGLE PLAY STORE CARD --- */}
            <div className="bg-gradient-to-r from-teal-900/40 via-emerald-900/30 to-slate-900 border border-teal-500/50 rounded-2xl p-5 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-teal-950/80 rounded-full border border-teal-400 flex items-center justify-center mb-3"><Smartphone className="w-6 h-6 text-teal-400" /></div>
              <h4 className="text-lg font-semibold text-white mb-1">Spritedex is on Android!</h4>
              <p className="text-sm text-slate-300 mb-5">Take your collection on the go with the native Android app.</p>
              <a href="https://play.google.com/store/apps/details?id=com.prosynctech.spritedex" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold py-3 px-6 rounded-xl text-xs sm:text-sm transition-all shadow-lg w-full">Get it on Google Play</a>
            </div>
          </section>
        )}
      </main>

      {/* --- HIDDEN COLLECTOR CARD POSTER FOR EXPORT --- */}
      {user && (() => {
        // Separate sprites by season
        const c8Sprites = SPRITES_DATABASE.filter(s => s.season === 'C8S1');
        const msSprites = SPRITES_DATABASE.filter(s => s.season === 'C7MS');
        const s4Sprites = SPRITES_DATABASE.filter(s => s.season === 'C7S4');
        const s3Sprites = SPRITES_DATABASE.filter(s => s.season === 'C7S3');

        // Helper to calculate accurate variants math for a specific season
        const getStats = (sprites) => {
          let possible = 0, collected = 0;
          sprites.forEach(s => {
            possible += s.variants.length;
            collected += s.variants.filter(v => collection[s.id]?.[v]).length;
          });
          return {
            possible,
            collected,
            percentage: possible === 0 ? 0 : Math.round((collected / possible) * 100)
          };
        };

        const c8Stats = getStats(c8Sprites);
        const msStats = getStats(msSprites);
        const s4Stats = getStats(s4Sprites);
        const s3Stats = getStats(s3Sprites);

        // Check if the user actually owns anything in these seasons to prevent empty sections
        const hasC8 = c8Sprites.some(s => variantsList.some(v => collection[s.id]?.[v]));
        const hasMS = msSprites.some(s => variantsList.some(v => collection[s.id]?.[v]));
        const hasS4 = s4Sprites.some(s => variantsList.some(v => collection[s.id]?.[v]));
        const hasS3 = s3Sprites.some(s => variantsList.some(v => collection[s.id]?.[v]));

        const renderGrid = (sprites) => (
          <div className="grid grid-cols-6 gap-5">
            {sprites.filter(s => variantsList.some(v => collection[s.id]?.[v])).map(sprite => {
              const ownedVariants = sprite.variants.filter(v => collection[sprite.id]?.[v]);
              const displayVariant = ownedVariants.includes('base') ? 'base' : ownedVariants[0];
              return (
                <div key={sprite.id} className="bg-[#171a21] border border-slate-800 rounded-2xl p-4 flex flex-col items-center text-center shadow-lg">
                  <div className="w-20 h-20 bg-slate-900 rounded-xl p-2 border border-slate-700/50 flex items-center justify-center mb-3 shadow-inner">
                    <img src={sprite.images[displayVariant]} className="w-full h-full object-contain drop-shadow-md" alt="" />
                  </div>
                  <span className="text-sm font-semibold text-white truncate w-full mb-3">{sprite.name}</span>
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {ownedVariants.map(v => (
                      <div key={v} className={`w-4 h-4 rounded-full border border-slate-900 shadow-sm relative ${VARIANT_INFO[v]?.bgColor}`}>
                        {mastery[sprite.id]?.[v] && (
                          <Crown className="w-3 h-3 text-yellow-400 absolute -top-1.5 -left-1" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        );

        return (
          <div className="fixed top-0 left-0 pointer-events-none -z-50">
            <div id="full-collection-export" className="w-[1000px] bg-[#0b0c10] p-10 border-4 border-cyan-500/30 flex flex-col opacity-0">

              {/* Main Header */}
              <div className="flex justify-between items-end border-b-2 border-slate-800 pb-6 mb-8">
                <div>
                  <h1 className="text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-yellow-400 to-pink-500 uppercase italic mb-2">SPRITEDEX</h1>
                  <h2 className="text-3xl font-black text-white uppercase italic">@{spriteId} <span className="text-slate-500 text-2xl font-bold">| COLLECTOR CARD</span></h2>
                </div>
              </div>

              {/* Chapter 8 : Season 1 Section (current season) */}
              {hasC8 && (
                <div className={hasMS || hasS4 || hasS3 ? "mb-10" : "mb-4"}>
                  <div className="flex justify-between items-end border-b border-slate-700/50 pb-2 mb-6">
                    <h3 className="text-2xl font-black text-emerald-400 italic">CHAPTER 8 : SEASON 1</h3>
                    <div className="text-right">
                      <span className="text-2xl font-black text-white font-mono block mb-0.5">{c8Stats.percentage}% COMPLETE</span>
                      <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{c8Stats.collected} / {c8Stats.possible} SECURED</span>
                    </div>
                  </div>
                  {renderGrid(c8Sprites)}
                </div>
              )}

              {/* Chapter 7 : MS Section */}
              {hasMS && (
                <div className={hasS4 || hasS3 ? "mb-10" : "mb-4"}>
                  <div className="flex justify-between items-end border-b border-slate-700/50 pb-2 mb-6">
                    <h3 className="text-2xl font-black text-cyan-400 italic">CHAPTER 7 : MS</h3>
                    <div className="text-right">
                      <span className="text-2xl font-black text-white font-mono block mb-0.5">{msStats.percentage}% COMPLETE</span>
                      <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{msStats.collected} / {msStats.possible} SECURED</span>
                    </div>
                  </div>
                  {renderGrid(msSprites)}
                </div>
              )}

              {/* Season 4 Section */}
              {hasS4 && (
                <div className={hasS3 ? "mb-10" : "mb-4"}>
                  <div className="flex justify-between items-end border-b border-slate-700/50 pb-2 mb-6">
                    <h3 className="text-2xl font-black text-slate-400 italic">CHAPTER 7 : SEASON 4 <span className="text-sm bg-slate-800 px-2 py-1 rounded ml-2 not-italic text-slate-300 tracking-wider">VAULTED</span></h3>
                    <div className="text-right">
                      <span className="text-2xl font-black text-white font-mono block mb-0.5">{s4Stats.percentage}% COMPLETE</span>
                      <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{s4Stats.collected} / {s4Stats.possible} SECURED</span>
                    </div>
                  </div>
                  {renderGrid(s4Sprites)}
                </div>
              )}

              {/* Season 3 Section */}
              {hasS3 && (
                <div className="mb-4">
                  <div className="flex justify-between items-end border-b border-slate-700/50 pb-2 mb-6">
                    <h3 className="text-2xl font-black text-slate-400 italic">CHAPTER 7 : SEASON 3 <span className="text-sm bg-slate-800 px-2 py-1 rounded ml-2 not-italic text-slate-300 tracking-wider">VAULTED</span></h3>
                    <div className="text-right">
                      <span className="text-2xl font-black text-white font-mono block mb-0.5">{s3Stats.percentage}% COMPLETE</span>
                      <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{s3Stats.collected} / {s3Stats.possible} SECURED</span>
                    </div>
                  </div>
                  {renderGrid(s3Sprites)}
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-slate-800 text-center flex items-center justify-between">
                <span className="text-slate-600 text-sm font-bold uppercase tracking-widest">Generated by Spritedex</span>
                <span className="text-slate-600 text-sm font-bold uppercase tracking-widest">{new Date().toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        );
      })()}

      {isPetEnabledFor(user?.uid) && (
        <PetReminderSync uid={user.uid} spritesDatabase={SPRITES_DATABASE} onOpenPet={() => { setCurrentView('pet'); setActiveViewingFriend(null); }} />
      )}

      {/* --- BOTTOM NAVIGATION BAR --- */}
      <nav className={`fixed bottom-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-md px-2 pt-2 ${Capacitor.getPlatform() === 'ios' ? 'pb-7' : 'pb-2'}`}>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-pink-500 via-violet-500 to-cyan-400 shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
        <div className="max-w-md mx-auto flex">
          {[
            { view: 'sprites', name: 'Sprites', Icon: List, tone: 440 },
            { view: 'mastery', name: 'Mastery', Icon: Crown, tone: 523 },
            { view: 'comms', name: 'Comms', Icon: Radio, tone: 587 },
            { view: 'friends', name: 'Squad', Icon: Users, tone: 659 },
            ...(isPetEnabledFor(user?.uid) ? [{ view: 'pet', name: 'Pet', Icon: PawPrint, tone: 720 }] : []),
          ].map(({ view, name, Icon, tone }) => {
            // A friend's collection is part of the Squad tab.
            const active = activeViewingFriend ? view === 'friends' : currentView === view;
            return (
              <button key={view} onClick={() => { setShowMoreMenu(false); setCurrentView(view); setActiveViewingFriend(null); playBeep(tone, 'sine', 0.05); if (view === 'comms' && hasUnreadReplies) clearUnreadReplies(); }} className={`flex-1 flex flex-col items-center gap-1 py-1 relative transition-colors ${active ? 'text-cyan-300' : 'text-slate-500'}`}>
                <Icon className={`w-5 h-5 ${active ? 'drop-shadow-[0_0_8px_rgba(34,211,238,1)]' : ''}`} />
                {view === 'comms' && hasUnreadReplies && <span className="absolute top-0.5 right-[28%] w-2 h-2 bg-red-500 rounded-full animate-pulse" />}
                {view === 'pet' && <PetAttentionDot uid={user.uid} />}
                <span className="text-[11px] font-medium">{name}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/*" element={<MainApp />} />
      </Routes>
    </Router>
  );
}