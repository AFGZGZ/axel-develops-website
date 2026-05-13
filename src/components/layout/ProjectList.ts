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

export const projects: Project[] = [
  {
    title: "Tokki Korean",
    desc: "An all-in-one Korean learning app for Android.",
    image: tokki,
    url: "https://www.tokkikorean.com",
    types: ["app"],
    tech: ["React Native", "Android", "ML Kit"],
  },
  {
    title: "OKDict",
    desc: "A desktop dictionary application for Windows, designed for fast Korean ↔ English lookup with ranking-based search.",
    image: dict,
    types: ["desktop"],
    tech: ["React", "Electron", "Tailwind", "SQLite"],
    url: "https://github.com/AFGZGZ/offline-korean-dictionary",
  },
  {
    title: "SQLite Korean dictionaries",
    desc: "JSON/XML-to-SQLite conversion tools and pre-packaged SQLite dictionaries based on KRDict data from the Korean Language Institute.",
    image: sqlite,
    types: ["other"],
    tech: ["Python", "Node", "SQLite"],
    url: "https://github.com/AFGZGZ/SQLite-Korean-Dictionaries",
  },
  {
    title: "Facility management Web App with 360° photo viewer",
    desc: "Led development of a facility management platform at atBIM. Project under NDA.",
    image: three,
    types: ["web"],
    tech: ["React", "Three.js", "Express", "MongoDB"],
    details:
      "In addition to full-stack development, I built a lightweight embeddable 360° photo viewer with interactive hotspots using Three.js, plus a Mapbox integration for visual ZIP code selection.",
  },
  {
    title: "Autodesk Revit plugin for a robotics layout solution",
    desc: "As part of atBIM I contributed with the development of a data extraction Revit plugin for a Fortune 500 company. Unfortunately the project is under NDA",
    image: revit,
    types: ["other"],
    tech: ["C#", "Autodesk Revit"],
    details:
      "Focused on extracting and categorizing data from Revit models for downstream robot instruction generation.",
  },
  {
    title:
      "Dashboard with Autodesk Platform Services integration for a retail company",
    desc: "With the atBIM team we built a dashboard for retail space optimization using Autodesk Platform Services. Project under NDA.",
    image: retail,
    types: ["web"],
    tech: ["Autodesk Platform Services", "React", "Express"],
    details:
      "Integrated Autodesk's 3D viewer and data APIs to let clients visualize, inspect, and filter retail installations across locations.",
  },
  {
    title: "VR/AR catalog for commercial spaces furniture",
    desc: "My first project at atBIM was to co-develop a configurable VR/AR catalog and asset pipeline for commercial furniture visualization. Project under NDA.",
    image: unreal,
    types: ["ar/vr"],
    tech: ["Unreal Engine", "Blueprints", "Autodesk tools"],
    details:
      "Built a pipeline to transform Autodesk models into interactive Unreal-based AR/VR experiences with a  custom 3ds Max scripts to normalize axis differences between Autodesk and Unreal workflows.",
  },
  {
    title: "Jam Games",
    desc: "A collection of game jam projects built in 1–7 days, mostly browser-based experiments and prototypes.",
    image: games,
    types: ["games"],
    tech: ["React"],
    url: "https://itch.io/profile/afg",
  },
  {
    title: "YouTube™ Subtitle to text downloader Chrome extension",
    desc: "A lightweight and simple to use, open-source Chrome extension for downloading txt files with all the subtitles (line by line) from a YouTube™ video.",
    image: ext,
    types: ["other"],
    tech: ["Chrome extension", "Browser Javascript Injection"],
    url: "https://chromewebstore.google.com/detail/youtube-subtitle-to-text/neefmbgjalidohpipkjabeeploobfoon?pli=1",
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
    types: ["web"],
    tech: ["Hono", "Cloudflare Workers", "React"],
  },
];
