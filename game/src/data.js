// LANTERN LINE data: 12 sorties, 3 storm fronts, 4 aircraft, 24 refits, 30 feats.
export const AIRCRAFT=[
 {id:'moth',name:'Moth-9 Mailplane',desc:'Nimble canvas biplane. Forgiving stall, small tank.',speed:1.0,fuel:70,hull:80,agility:1.25,color:'#e8b34b'},
 {id:'heron',name:'Heron Flying Boat',desc:'Water landings anywhere. Slow climb, huge cargo bay.',speed:.92,fuel:95,hull:100,agility:.95,color:'#7fd4c1'},
 {id:'kestrel',name:'Kestrel Courier',desc:'Fast twin-tail. Burns fuel, shrugs off crosswind.',speed:1.22,fuel:80,hull:85,agility:1.1,color:'#e06c5a'},
 {id:'albatross',name:'Albatross Night Freighter',desc:'Four engines, lit cockpit, flies through anything once.',speed:1.05,fuel:130,hull:140,agility:.8,color:'#b9c6e8'}];
export const SORTIES=[
 {name:'First Post',bay:'Ember Bay',job:'Mail drop',rings:5,wind:4,storm:0,dist:900,reward:120,brief:'Thread the dawn gates and drop the mail sack on the pier.'},
 {name:'Lighthouse Oil',bay:'Gullspire',job:'Cargo drop',rings:6,wind:8,storm:0,dist:1100,reward:150,brief:'Oil drums for the lighthouse. Crosswind off the headland.'},
 {name:'Fever Run',bay:'Saltmarsh',job:'Medevac pickup',rings:6,wind:10,storm:1,dist:1200,reward:190,brief:'Land on the marsh channel, take the doctor aboard, climb out.'},
 {name:'Front One',bay:'Nine Bays',job:'Storm crossing',rings:8,wind:16,storm:1,dist:1500,reward:240,brief:'The first storm front closes the low fields. Stay in the lantern line.'},
 {name:'Glass Calm',bay:'Mirror Strait',job:'Photo survey',rings:7,wind:3,storm:0,dist:1300,reward:210,brief:'Photograph every gate low and slow. Reflections lie about height.'},
 {name:'Night Mail',bay:'Vesper Roads',job:'Night delivery',rings:8,wind:9,storm:0,dist:1600,reward:260,brief:'Follow the lit buoys. The bays are black glass tonight.'},
 {name:'Lightning Post',bay:'Cinder Reef',job:'Urgent dispatch',rings:8,wind:14,storm:2,dist:1700,reward:320,brief:'Lightning walks the reef. A strike hurts one surface at a time.'},
 {name:'The Long Diversion',bay:'Outer Isles',job:'Divert-or-push',rings:9,wind:18,storm:2,dist:2000,reward:380,brief:'Fuel says divert. The village says push. You decide, captain.'},
 {name:'Front Two',bay:'Widow Channel',job:'Storm crossing',rings:10,wind:22,storm:2,dist:2100,reward:450,brief:'Second front. Gusts shove you off the line; correct early.'},
 {name:'Rescue at Gull Rock',bay:'Gull Rock',job:'Sea rescue',rings:9,wind:15,storm:1,dist:1900,reward:430,brief:'A trawler is breaking up. Drop the raft inside the ring of foam.'},
 {name:'The Quiet Hour',bay:'Dawn Shelf',job:'Dawn patrol',rings:10,wind:7,storm:0,dist:2200,reward:480,brief:'One calm hour before the last front. Bank fuel, bank altitude.'},
 {name:'Typhoon Post',bay:'Nine Bays',job:'Final crossing',rings:12,wind:28,storm:3,dist:2600,reward:700,brief:'Typhoon No. 9 makes landfall at dusk. The last mail goes through you.'}];
export const REFITS=['Long-range tank','Reinforced hull','Storm compass','Feathered props','Heated pitot','Cargo winch','Night lanterns','Crosswind rudder','Lightning rods','Patch kit','Trim tabs','Aux fuel pump','Rain visor','Signal flares','Ballast tanks','Silk control cables','Storm shutters','Reserve magneto','Drop sight','Foam floats','Engine cowls','Radio beacon','Ice guards','Captain\u2019s thermos'].map((n,i)=>({name:n,cost:60+i*15,desc:['+18 fuel','+20 hull','gusts read earlier','less drag','no icing stall','faster drops','night gates glow','crosswind halved','lightning halved','repair mid-flight','steadier pitch','fuel sips slower','clear view in rain','+score on drops','water landing safer','agility up','storm damage down','engine restarts','drop accuracy up','rough water ok','engine damage down','divert fields marked','no wing ice','morale: +score'][i]}));
export const FEATS=['First Post','Clean Gates','Storm Runner','Deadstick Hero','Night Owl','Fuel Miser','Ring Master','Soft Hands','Crosswind Ace','Lightning Rod','Diverted Wisely','Pushed Through','Rescuer','Photo Finish','No Scratches','Full Tank','Empty Tank','Low Pass','High Road','Perfect Drop','Twelve Sorties','Three Fronts','All Aircraft','Refit Regular','Career Captain','Dawn Patrol','Typhoon Post','Lantern Keeper','Mail Never Late','Legend of Nine Bays'];
export const RANKS=['Cadet','Postman','Courier','Storm Pilot','Captain','Lantern Keeper'];
