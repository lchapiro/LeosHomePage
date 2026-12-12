$(function () {
            var $world = $(".world");
            if (!window.Raphael || !$.fn.mapael ||
                !$.mapael || !$.mapael.maps || !$.mapael.maps.world_countries) {
                var mapError = "The interactive map could not load. Please check that JavaScript and the map resources are available. / Die interaktive Karte konnte nicht geladen werden.";
                console.error("Travel map dependencies are missing.", {
                    raphael: !!window.Raphael,
                    mapael: !!$.fn.mapael,
                    worldMap: !!($.mapael && $.mapael.maps && $.mapael.maps.world_countries)
                });
                $world.append($("<p>", { "class": "map-load-error", text: mapError }));
                return;
            }

            var data = {    
                "2009": {
                    "areas": {
						"DE": {
                            "value": 36848343,
                            "href": "germany.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">Germany<br>Bastei / Usedom</span>"
                            }
                        },
						"CY": {
                            "value": 100000000000,
                            "href": "cyprus.html",
                            "tooltip": {"content": "<span style=\"font-weight:bold;\">Zypern<br>Πάφος</span>" }
                        },
						 "UA": {
							"value":100000000000,
                            "href": "kiew.html",
                            "tooltip": {"content": "<span style=\"font-weight:bold;\">Ukraine<br>Kiew</span>" }
                        },
						"PL": {
                            "value": 2344787,
                            "href": "polen.html",
                            "tooltip": { "content": "<span style=\"font-weight:bold;\">Polen<br>Ustka</span>" }
                        },
						 "ES": {
							"value":100000000000,
                            "href": "spain.html",
                            "tooltip": {"content": "<span style=\"font-weight:bold;\">Spanien<br>Teneriffa / Barcelona</span>" }
                        },
						"LV": {
                            "value": 100000000000,
                            "href": "letonia.html",
                            "tooltip": {"content": "<span style=\"font-weight:bold;\">Lettland</span>" }
                        },
						"ID": {
                            "value": 100000000000,
                            "href": "bali.html",
                            "tooltip": {"content": "<span style=\"font-weight:bold;\">Bali<br>Nusa Dua</span>" }
                        },
						"NO": {
                            "value": 100000000000,
                            "href": "norw.html",
                            "tooltip": {"content": "<span style=\"font-weight:bold;\">Norwegen</span>" }
                        },
						"MY": {
                            "value": 39934012,
                            "href": "AIDAstella.html",
                            "tooltip": {"content": "<span style=\"font-weight:bold;\">Malaysia</span>" }
                        },
						"MX": {
                            "value": 34303763,
                            "href": "mexico.html",
                            "tooltip": {"content": "<span style=\"font-weight:bold;\">Mexico<br>Rivera Maya</span>" }
                        },
						"GR": {
                            "value": 42346976,
                            "href": "meteora.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">Griechenland<br>Meteora / Kreta</span>"
                            }
                        },
						"IT": {
                            "value": 18844342,
                            "href": "italy.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">Italy<br>Etna</span>"
                            }
                        },
						"NL": {
                            "value": 57354880,
                            "href": "holland.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">Holland<br>Amsterdam</span>"
                            }
                        },
						"GB": {
                            "value": 13000216,
                            "href": "england.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">United Kingdom<br>London</span>"
                            }
                        },
						"MA": {
                            "value": 53031653,
                            "href": "marocco.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">Marocco<br>Marrakech</span>"
                            }
                        },
						"MU": {
                            "value": 52836057,
                            "href": "mauritius.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">Mauritius</span>"
                            }
                        },
						"TH": {
                            "value": 1962735,
                            "href": "thailand.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">Thailand<br>Bangkok/Phuket</span>"
                            }
                        },
						"PT": {
                            "value": 46467295,
                            "href": "potugal.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">Portugal<br>Lissabon</span>"
                            }
                        },
						"US": {
                            "value": 27560260,
                            "href": "usa.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">United States<br>New York / Florida</span>"
                            }
                        },
						"BS": {
                            "value": 12601712,
                            "href": "AIDAdiva.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">Bahamas<br>Nassau</span>"
                            }
                        },
						"DO": {
                            "value": 47388608,
                            "href": "AIDAdiva.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">Dominikanische Republik<br>Santo Domingo</span>"
                            }
                        },
						"EG": {
                            "value": 30174304,
                            "href": "egypt.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">Egypt</span><br />Hurghada/SomaBay"
                            }
                        },
						"TZ": {
                            "value": 47171076,
                            "href": "sansibar.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">Tansania</span><br />Sansibar"
                            }
                        },
						"CN": {
                            "value": 23843930,
                            "href": "AIDAbella.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">China<br>Shanghai"
                            }
                        },
						"JP": {
                            "value": 14800799,
                            "href": "AIDAbella.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">Japan<br>Ishigaki"
                            }
                        },
						"VN": {
                            "value": 7671588,
                            "href": "AIDAbella.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">Vietnam"
                            }
                        },
						"FR": {
                            "value": 39281415,
                            "href": "france.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">France</span><br />Paris"
                            }
                        },
						"OM": {
                            "value": 48829074,
                            "href": "MeinSchiff4.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">Oman</span><br />Population : 48829074"
                            }
                        },
						"AE": {
                            "value": 20484061,
                            "href": "MeinSchiff4.html",
                            "tooltip": {
                                "content": "<span style=\"font-weight:bold;\">United Arab Emirates</span><br />Population : 20484061"
                            }
                        }
                    },
                    
                }
            };

            // Default plots params
            var plots = {
                
            };

            // Mapael initialisation. Mousewheel is optional because map zoom is disabled.
            try {
                $world.mapael({
                map: {
                    name: "world_countries",
                    defaultArea: {
                        attrs: {
                            fill: "white",
                            stroke: "orange",
                            "stroke-width": 2.0
                        }
                    },
                    defaultPlot: {
                        text: {
                            attrs: {
                                fill: "#b4b4b4",
                                "font-weight": "normal"
                            },
                            attrsHover: {
                                fill: "#fff",
                                "font-weight": "normal"
                            }
                        }
                    }
                    , zoom: {
                        enabled: false
                        , step: 0.5
                        , maxLevel: 2
                    }
                },
                legend: {
                    area: {
                        display: false,
                        title: "",
                        marginBottom: 7,
                        slices: [
                            {
                                max: 5000000,
                                attrs: {
                                    fill: "#6ECBD4"
                                },
                                label: "Less than 5M"
                            },
                            {
                                min: 5000000,
                                max: 10000000,
                                attrs: {
                                    fill: "#3EC7D4"
                                },
                                label: "Between 5M and 10M"
                            },
                            {
                                min: 10000000,
                                max: 50000000,
                                attrs: {
                                    fill: "#028E9B"
                                },
                                label: "Between 10M and 50M"
                            },
                            {
                                min: 50000000,
                                attrs: {
                                    fill: "#01565E"
                                },
                                label: "More than 50M"
                            }
                        ]
                    },
                    plot: {
                        // The plot legend is disabled; use the existing map element as its required container.
                        // This avoids a hard dependency on a separate .plotLegend node in older local copies.
                        cssClass: "map",
                        display: false,
                        title: "City population",
                        marginBottom: 6,
                        slices: [
                            {
                                type: "circle",
                                max: 500000,
                                attrs: {
                                    fill: "#FD4851",
                                    "stroke-width": 1
                                },
                                attrsHover: {
                                    transform: "s1.5",
                                    "stroke-width": 1
                                },
                                label: "Less than 500 000",
                                size: 2
                            },
                            {
                                type: "circle",
                                min: 500000,
                                max: 1000000,
                                attrs: {
                                    fill: "#FD4851",
                                    "stroke-width": 1
                                },
                                attrsHover: {
                                    transform: "s1.5",
                                    "stroke-width": 1
                                },
                                label: "Between 500 000 and 1M",
                                size: 5
                            },
                            {
                                type: "circle",
                                min: 1000000,
                                attrs: {
                                    fill: "#FD4851",
                                    "stroke-width": 1
                                },
                                attrsHover: {
                                    transform: "s1.5",
                                    "stroke-width": 1
                                },
                                label: "More than 1M",
                                size: 3
                            }
                        ]
                    }
                },
                plots: $.extend(true, {}, data[2009]['plots'], plots),
                areas: data[2009]['areas']
                });
            } catch (error) {
                console.error('Travel map initialization failed:', error);
                $world.append($('<p>', {
                    'class': 'map-load-error',
                    text: 'The interactive map could not be initialized. / Die interaktive Karte konnte nicht initialisiert werden.'
                }));
            }
        });