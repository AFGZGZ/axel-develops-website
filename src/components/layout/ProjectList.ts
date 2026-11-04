import type { Project } from "./ProjectItem";
import csc from "../../assets/csc.webp";
import dict from "../../assets/dict.webp";
import ext from "../../assets/ext.webp";
import games from "../../assets/games.webp";
import lenguaki from "../../assets/lenguaki.webp";
import retail from "../../assets/retail.webp";
import revit from "../../assets/revit.webp";
import sqlite from "../../assets/sqlite.webp";
import three from "../../assets/three.webp";
import tokki from "../../assets/tokki.webp";
import unreal from "../../assets/unreal.webp";
import zero from "../../assets/zeroweb.webp";

export const projects: Project[] = [
  {
    title: "Tokki Korean",
    desc: "An all-in-one Korean learning app for Android.",
    image: tokki,
    url: "https://www.tokkikorean.com",
    types: ["app"],
    tech: ["React Native", "Java", "Android", "NLP", "ML Kit"],
  },
  {
    title: "Tokki Korean Dictionary",
    desc: "A blazing fast offline Korean ↔ English/Spanish dictionary for Android",
    image: dict,
    types: ["app"],
    tech: ["React Native", "Expo", "Android"],
    url: "https://play.google.com/store/apps/details?id=com.tokkidict",
  },
  //   {
  //   title: "OKDict",
  //   desc: "A desktop dictionary application for Windows, designed for fast Korean ↔ English lookup with ranking-based search.",
  //   image: dict,
  //   types: ["desktop"],
  //   tech: ["React", "Electron", "Tailwind", "SQLite"],
  //   url: "https://github.com/AFGZGZ/offline-korean-dictionary",
  // },
  {
    title: "SQLite Korean dictionaries",
    desc: "JSON/XML to SQLite conversion tools and pre-packaged SQLite dictionaries based on the KRDict dictionary from the Korean Language Institute.",
    image: sqlite,
    types: ["other"],
    tech: ["Python", "Javascript", "SQLite"],
    url: "https://github.com/AFGZGZ/SQLite-Korean-Dictionaries",
  },
  {
    title: "Facility management Web App with 360° photo viewer",
    desc: "I led the development of a facility management platform at atBIM for a US based client. Project under NDA.",
    image: three,
    types: ["web"],
    tech: ["React", "Three.js", "Express", "MongoDB", "Azure"],
    details:
      "I introduce several custom implementations like a lightweight embeddable 360° photo viewer with interactive hotspots using Three.js and a Mapbox integration with a special geojson layer for visual ZIP code selection in all US states.",
  },
  {
    title: "Autodesk Revit plugin for a robotics layout solution",
    desc: "As part of atBIM I contributed with the development of a data extraction Revit plugin for a Fortune 500 company. Project under NDA.",
    image: revit,
    types: ["other"],
    tech: ["C#", "Autodesk Revit", "CAD"],
    details:
      "I Focused on the extraction and categorization of data from Revit models for downstream layout generation.",
  },
  {
    title:
      "Dashboard with Autodesk Platform Services integration for a retail company",
    desc: "With the atBIM team we built a dashboard for retail space optimization using Autodesk Platform Services. Project under NDA.",
    image: retail,
    types: ["web"],
    tech: ["Autodesk Platform Services", "React", "Express"],
    details:
      "I Integrated Autodesk's 3D viewer and data APIs to let clients visualize, inspect, and filter retail installations across multiple locations.",
  },
  {
    title: "VR catalog for commercial spaces furniture",
    desc: "My first project at atBIM was to co-develop a configurable VR catalog and asset pipeline for commercial furniture visualization. Project under NDA.",
    image: unreal,
    types: ["ar/vr"],
    tech: ["Unreal Engine", "VR", "Autodesk tools"],
    details:
      "I focused on introducing an 'on execution' data injection system and refined the pipeline with a custom 3ds Max scripts to normalize 3D asset integration between Autodesk and Unreal workflows.",
  },
  {
    title: "YouTube™ Subtitle to text downloader Chrome extension",
    desc: "A lightweight and simple to use, open-source Chrome extension for downloading txt files with all the subtitles (line by line) from a YouTube™ video.",
    image: ext,
    types: ["other"],
    tech: ["Chrome extension", "Javascript", "Browser Javascript Injection"],
    url: "https://chromewebstore.google.com/detail/youtube-subtitle-to-text/neefmbgjalidohpipkjabeeploobfoon?pli=1",
  },
  {
    title: "The 000 website initiative",
    desc: "An open-source project to help small businesses and organizations have a true 0 cost website. The pilot has started with the 'Seoul Indies' community.",
    image: zero,
    types: ["web"],
    tech: ["Astro", "Cloudflare Pages", "Cloudflare workers", "Decap CMS"],
    url: "https://github.com/AFGZGZ/new-seoul-indies-project",
  },
  {
    title: "Jam Games",
    desc: "A collection of game jam projects built in 1–7 days, mostly browser-based experiments and prototypes.",
    image: games,
    types: ["games"],
    tech: ["React", "Game Design"],
    url: "https://itch.io/profile/afg",
  },
  {
    title: "Lenguaki",
    desc: "Language-learning game project selected as a finalist in Zaragoza Activa's 'Convierte tu idea en negocio' 2021 and the first edition of GameDevLab.",
    image: lenguaki,
    types: ["app"],
    tech: ["Unity Engine", "C#"],
    details:
      "A 'learn through games' concept designed to improve English skills through narrative driven scenarios adapted to the user's level and preferences. Currently discontinued, with some ideas being incorporated into Cool School Club.",
  },
  {
    title: "Cool School Club",
    desc: "COMING SOON!",
    image: csc,
    types: ["web", "AR"],
    tech: ["AR", "React", "Firebase", "Firestore"],
  },
];
