/* GENERATED from ui/card/data/details.json by ui/card/details.build.js — do not edit.
 * The card editor's per-type form schemas: shapes inlined, control defaults applied,
 * lookup vocabularies materialized from render.js / icons.data.js / the manifest. */
export const SCHEMA_TYPE_GROUPS = [
	{
		"label": "Editorial & journalism",
		"options": [
			{
				"value": "content",
				"label": "Content (CreativeWork — fallback)"
			},
			{
				"value": "article",
				"label": "Article"
			},
			{
				"value": "news",
				"label": "News (NewsArticle)"
			},
			{
				"value": "quote",
				"label": "Quote (Quotation)"
			},
			{
				"value": "claim",
				"label": "Fact check (ClaimReview)"
			},
			{
				"value": "fact",
				"label": "Fact (Statement)"
			}
		]
	},
	{
		"label": "Commerce & offers",
		"options": [
			{
				"value": "product",
				"label": "Product"
			},
			{
				"value": "review",
				"label": "Review"
			},
			{
				"value": "booking",
				"label": "Booking (Reservation)"
			},
			{
				"value": "comparison",
				"label": "Comparison (ItemList)"
			},
			{
				"value": "membership",
				"label": "Membership (Offer)"
			},
			{
				"value": "software",
				"label": "Software (SoftwareApplication)"
			},
			{
				"value": "loyalty",
				"label": "Loyalty programme (MemberProgram)"
			}
		]
	},
	{
		"label": "Screen",
		"options": [
			{
				"value": "video",
				"label": "Video (VideoObject)"
			},
			{
				"value": "movie",
				"label": "Movie"
			},
			{
				"value": "movieseries",
				"label": "Movie series (MovieSeries)"
			},
			{
				"value": "tvseries",
				"label": "TV series (TVSeries)"
			},
			{
				"value": "tvepisode",
				"label": "TV episode (TVEpisode)"
			}
		]
	},
	{
		"label": "Audio",
		"options": [
			{
				"value": "podcast",
				"label": "Podcast (PodcastEpisode)"
			},
			{
				"value": "music",
				"label": "Album (MusicAlbum)"
			},
			{
				"value": "musicgroup",
				"label": "Band (MusicGroup)"
			},
			{
				"value": "podcastseries",
				"label": "Podcast series (PodcastSeries)"
			}
		]
	},
	{
		"label": "Page & picture",
		"options": [
			{
				"value": "gallery",
				"label": "Gallery (ImageGallery)"
			},
			{
				"value": "book",
				"label": "Book"
			},
			{
				"value": "bookseries",
				"label": "Book series (BookSeries)"
			},
			{
				"value": "comicseries",
				"label": "Comic series (ComicSeries)"
			},
			{
				"value": "comicissue",
				"label": "Comic issue (ComicIssue)"
			},
			{
				"value": "artwork",
				"label": "Artwork (VisualArtwork)"
			}
		]
	},
	{
		"label": "Learning & reference",
		"options": [
			{
				"value": "course",
				"label": "Course"
			},
			{
				"value": "achievement",
				"label": "Achievement (EducationalOccupationalCredential)"
			},
			{
				"value": "goal",
				"label": "Goal (AchieveAction)"
			},
			{
				"value": "howto",
				"label": "How-to (HowTo)"
			},
			{
				"value": "quiz",
				"label": "Quiz — flashcards"
			},
			{
				"value": "glossary",
				"label": "Glossary (DefinedTermSet)"
			}
		]
	},
	{
		"label": "People, work & history",
		"options": [
			{
				"value": "job",
				"label": "Job (JobPosting)"
			},
			{
				"value": "profile",
				"label": "Profile (Person)"
			},
			{
				"value": "timeline",
				"label": "Timeline (EventSeries)"
			},
			{
				"value": "organization",
				"label": "Organization (multi-office)"
			},
			{
				"value": "artist",
				"label": "Artist (Person)"
			}
		]
	},
	{
		"label": "Food & drink",
		"options": [
			{
				"value": "recipe",
				"label": "Recipe"
			},
			{
				"value": "business",
				"label": "Business (LocalBusiness)"
			},
			{
				"value": "menu",
				"label": "Menu"
			}
		]
	},
	{
		"label": "Places, events & property",
		"options": [
			{
				"value": "event",
				"label": "Event"
			},
			{
				"value": "location",
				"label": "Location (Place)"
			},
			{
				"value": "places",
				"label": "Places — a collection on one map (ItemList)"
			},
			{
				"value": "realestate",
				"label": "Real estate listing (RealEstateListing)"
			},
			{
				"value": "vacationrental",
				"label": "Vacation rental (VacationRental)"
			}
		]
	},
	{
		"label": "Sport",
		"options": [
			{
				"value": "workout",
				"label": "Workout (ExercisePlan)"
			}
		]
	},
	{
		"label": "Community & support",
		"options": [
			{
				"value": "poll",
				"label": "Poll (Question)"
			},
			{
				"value": "faq",
				"label": "FAQ (FAQPage)"
			},
			{
				"value": "contact",
				"label": "Contact (ContactPoint)"
			},
			{
				"value": "social",
				"label": "Social (SocialMediaPosting)"
			},
			{
				"value": "qa",
				"label": "Q&A (QAPage)"
			}
		]
	},
	{
		"label": "Data, health & operations",
		"options": [
			{
				"value": "statistic",
				"label": "Statistic (Observation)"
			},
			{
				"value": "announcement",
				"label": "Announcement (SpecialAnnouncement)"
			},
			{
				"value": "filelist",
				"label": "File list — downloadable files (ItemList)"
			},
			{
				"value": "dataset",
				"label": "Dataset"
			},
			{
				"value": "service",
				"label": "Service"
			},
			{
				"value": "medical",
				"label": "Health article (MedicalWebPage)"
			}
		]
	}
];
export const DETAILS_SCHEMAS = {
	"content": {},
	"article": {
		"subtype": {
			"type": "select",
			"lookup": "SUBTYPES.article",
			"control": "select"
		}
	},
	"news": {
		"subtype": {
			"type": "select",
			"lookup": "SUBTYPES.news",
			"control": "select"
		}
	},
	"product": {
		"rating": {
			"type": "object",
			"control": "fieldset",
			"fields": {
				"value": {
					"type": "number",
					"label": "Rating",
					"control": "number"
				},
				"max": {
					"type": "number",
					"note": "default 5",
					"control": "number"
				},
				"count": {
					"type": "number",
					"control": "number"
				}
			}
		},
		"price": {
			"type": "object",
			"control": "fieldset",
			"fields": {
				"current": {
					"type": "number",
					"control": "number"
				},
				"original": {
					"type": "number",
					"control": "number"
				},
				"currency": {
					"type": "string",
					"control": "text"
				},
				"discountText": {
					"type": "string",
					"control": "text"
				}
			}
		},
		"availability": {
			"type": "select",
			"lookup": "ITEM_AVAILABILITY",
			"control": "select"
		},
		"validUntil": {
			"type": "date",
			"control": "date"
		},
		"validUntilDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"availabilityStarts": {
			"type": "datetime",
			"note": "the Offer's availabilityStarts",
			"control": "datetime"
		},
		"availabilityEnds": {
			"type": "datetime",
			"note": "the Offer's availabilityEnds",
			"control": "datetime"
		},
		"countdown": {
			"type": "select",
			"lookup": "PRODUCT_COUNTDOWN",
			"note": "what the card counts down to: Available from, Available until or Price valid until; none = no countdown",
			"control": "select"
		},
		"sku": {
			"type": "string",
			"label": "SKU",
			"control": "text"
		},
		"brand": {
			"type": "string",
			"note": "→ Brand.name, rendered in the subheadline slot",
			"control": "text"
		},
		"brandUrl": {
			"type": "url",
			"note": "crawlable <a itemprop=\"url\"> around the brand name",
			"control": "url"
		},
		"subtype": {
			"type": "select",
			"lookup": "SUBTYPES.product",
			"control": "select"
		},
		"variants": {
			"type": "object",
			"note": "ProductGroup — emits only when subtype resolves to ProductGroup",
			"fields": {
				"variesBy": {
					"type": "array",
					"items": {
						"type": "select",
						"lookup": "VARIANT_AXES",
						"control": "select"
					},
					"control": "repeater"
				},
				"productGroupID": {
					"type": "string",
					"label": "Product group ID",
					"control": "text"
				},
				"control": {
					"type": "select",
					"lookup": "VARIANT_CONTROLS",
					"control": "select"
				},
				"tile": {
					"type": "string",
					"control": "text"
				},
				"layout": {
					"type": "string",
					"control": "text"
				},
				"items": {
					"type": "array",
					"items": {
						"fields": {
							"name": {
								"type": "string",
								"control": "text"
							},
							"sku": {
								"type": "string",
								"label": "SKU",
								"control": "text"
							},
							"color": {
								"type": "string",
								"control": "text"
							},
							"size": {
								"type": "string",
								"control": "text"
							},
							"material": {
								"type": "string",
								"control": "text"
							},
							"pattern": {
								"type": "string",
								"control": "text"
							},
							"label": {
								"type": "string",
								"note": "short picker label (variant control tile)",
								"control": "text"
							},
							"price": {
								"type": "number",
								"control": "number"
							},
							"currency": {
								"type": "string",
								"control": "text"
							},
							"availability": {
								"type": "select",
								"lookup": "ITEM_AVAILABILITY",
								"control": "select"
							},
							"url": {
								"type": "url",
								"control": "url"
							},
							"image": {
								"type": "url",
								"also": [
									"object"
								],
								"note": "url, or {src, alt} for the collage tile",
								"control": "url"
							}
						}
					},
					"ref": {
						"types": [
							"product"
						],
						"project": {
							"name": "headline",
							"sku": "details.variants.productGroupID",
							"price": "details.price.current",
							"currency": "details.price.currency"
						}
					},
					"control": "repeater"
				}
			},
			"control": "fieldset"
		},
		"reviews": {
			"type": "array",
			"items": {
				"fields": {
					"author": {
						"type": "string",
						"control": "text"
					},
					"rating": {
						"type": "number",
						"control": "number"
					},
					"max": {
						"type": "number",
						"control": "number"
					},
					"datePublished": {
						"type": "date",
						"control": "date"
					},
					"dateDisplay": {
						"type": "string",
						"display": true,
						"noBase": true,
						"control": "text"
					},
					"context": {
						"type": "string",
						"control": "text"
					},
					"headline": {
						"type": "string",
						"control": "text"
					},
					"body": {
						"type": "text",
						"control": "textarea"
					}
				}
			},
			"note": "detail pages only, never the teaser",
			"control": "repeater"
		}
	},
	"event": {
		"startDate": {
			"type": "datetime",
			"control": "datetime"
		},
		"endDate": {
			"type": "datetime",
			"control": "datetime"
		},
		"countdown": {
			"type": "select",
			"lookup": "EVENT_COUNTDOWN",
			"note": "what the card counts down to: the start (then \"On now\" until the end), the end, or the first ticket with that date; none = no countdown",
			"control": "select"
		},
		"dateDisplay": {
			"type": "string",
			"display": true,
			"noBase": true,
			"control": "text"
		},
		"attendanceMode": {
			"type": "select",
			"lookup": "ATTENDANCE_MODES",
			"control": "select"
		},
		"status": {
			"type": "string",
			"control": "text"
		},
		"subtype": {
			"type": "select",
			"lookup": "SUBTYPES.event",
			"control": "select"
		},
		"sport": {
			"type": "string",
			"requires": "subtype",
			"note": "SportsEvent only",
			"control": "text"
		},
		"homeTeam": {
			"type": "object",
			"requires": "subtype",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				},
				"url": {
					"type": "url",
					"control": "url"
				},
				"score": {
					"type": "number",
					"note": "visible only: schema.org has no score property",
					"control": "number"
				}
			},
			"note": "SportsEvent only: a SportsTeam",
			"control": "fieldset"
		},
		"awayTeam": {
			"type": "object",
			"requires": "subtype",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				},
				"url": {
					"type": "url",
					"control": "url"
				},
				"score": {
					"type": "number",
					"note": "visible only: schema.org has no score property",
					"control": "number"
				}
			},
			"note": "SportsEvent only: a SportsTeam",
			"control": "fieldset"
		},
		"matchStatus": {
			"type": "string",
			"requires": "subtype",
			"display": true,
			"noBase": true,
			"note": "shown under the score, e.g. Final, Half time",
			"control": "text"
		},
		"location": {
			"type": "object",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				},
				"address": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"organizer": {
			"type": "object",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"offers": {
			"type": "array",
			"items": {
				"fields": {
					"name": {
						"type": "string",
						"control": "text"
					},
					"price": {
						"type": "number",
						"control": "number"
					},
					"currency": {
						"type": "string",
						"control": "text"
					},
					"availability": {
						"type": "select",
						"lookup": "ITEM_AVAILABILITY",
						"control": "select"
					},
					"validThrough": {
						"type": "datetime",
						"control": "datetime"
					},
					"availabilityStarts": {
						"type": "datetime",
						"note": "Offer.availabilityStarts, also written as validFrom (Google: tickets go on sale)",
						"control": "datetime"
					},
					"availabilityEnds": {
						"type": "datetime",
						"note": "Offer.availabilityEnds",
						"control": "datetime"
					}
				}
			},
			"control": "repeater"
		}
	},
	"recipe": {
		"prepTime": {
			"type": "string",
			"note": "ISO 8601 duration, e.g. PT15M",
			"control": "text"
		},
		"cookTime": {
			"type": "string",
			"note": "ISO 8601 duration",
			"control": "text"
		},
		"servings": {
			"type": "number",
			"control": "number"
		},
		"ingredients": {
			"type": "array",
			"items": {
				"type": "string",
				"control": "text"
			},
			"control": "repeater"
		},
		"instructions": {
			"type": "array",
			"items": {
				"type": "string",
				"control": "text"
			},
			"note": "→ HowToStep accordion",
			"control": "repeater"
		}
	},
	"review": {
		"rating": {
			"type": "object",
			"control": "fieldset",
			"fields": {
				"value": {
					"type": "number",
					"label": "Rating",
					"control": "number"
				},
				"max": {
					"type": "number",
					"note": "default 5",
					"control": "number"
				},
				"count": {
					"type": "number",
					"control": "number"
				}
			}
		},
		"aggregateRating": {
			"type": "object",
			"control": "fieldset",
			"fields": {
				"value": {
					"type": "number",
					"label": "Rating",
					"control": "number"
				},
				"max": {
					"type": "number",
					"note": "default 5",
					"control": "number"
				},
				"count": {
					"type": "number",
					"control": "number"
				}
			}
		},
		"reviewer": {
			"type": "object",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				},
				"title": {
					"type": "string",
					"control": "text"
				},
				"avatar": {
					"type": "url",
					"control": "url"
				},
				"verified": {
					"type": "boolean",
					"control": "toggle"
				}
			},
			"control": "fieldset"
		},
		"reviewDate": {
			"type": "date",
			"control": "date"
		},
		"reviewDateDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"reviewerVerifiedText": {
			"type": "string",
			"note": "override for the \"Verified purchase\" badge",
			"control": "text"
		},
		"reviewedType": {
			"type": "select",
			"lookup": "REVIEWED_TYPES",
			"control": "select"
		},
		"productReviewed": {
			"type": "string",
			"control": "text"
		},
		"productImage": {
			"type": "url",
			"control": "url"
		},
		"productPrice": {
			"type": "object",
			"fields": {
				"amount": {
					"type": "number",
					"control": "number"
				},
				"currency": {
					"type": "string",
					"control": "text"
				},
				"current": {
					"type": "number",
					"control": "number"
				}
			},
			"control": "fieldset"
		}
	},
	"job": {
		"company": {
			"type": "string",
			"control": "text"
		},
		"industry": {
			"type": "string",
			"note": "suppressed when the envelope owns it",
			"control": "text"
		},
		"employmentType": {
			"type": "string",
			"note": "e.g. FULL_TIME",
			"control": "text"
		},
		"employmentTypeDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"location": {
			"type": "string",
			"control": "text"
		},
		"locationCountry": {
			"type": "string",
			"note": "ISO country code",
			"control": "text"
		},
		"salaryRange": {
			"type": "object",
			"fields": {
				"min": {
					"type": "number",
					"control": "number"
				},
				"max": {
					"type": "number",
					"control": "number"
				},
				"currency": {
					"type": "string",
					"control": "text"
				},
				"period": {
					"type": "string",
					"note": "e.g. YEAR",
					"control": "text"
				},
				"periodDisplay": {
					"type": "string",
					"display": true,
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"applicationDeadline": {
			"type": "date",
			"control": "date"
		},
		"applicationDeadlineDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"employerRating": {
			"type": "object",
			"note": "a 2nd top-level item (EmployerAggregateRating)",
			"fields": {
				"value": {
					"type": "number",
					"control": "number"
				},
				"count": {
					"type": "number",
					"control": "number"
				},
				"max": {
					"type": "number",
					"control": "number"
				},
				"organization": {
					"type": "string",
					"control": "text"
				},
				"sameAs": {
					"type": "url",
					"control": "url"
				}
			},
			"control": "fieldset"
		},
		"qualifications": {
			"type": "array",
			"items": {
				"type": "string",
				"control": "text"
			},
			"control": "repeater"
		},
		"benefits": {
			"type": "array",
			"items": {
				"type": "string",
				"control": "text"
			},
			"control": "repeater"
		}
	},
	"course": {
		"duration": {
			"type": "string",
			"control": "text"
		},
		"courseWorkload": {
			"type": "string",
			"control": "text"
		},
		"difficultyLevel": {
			"type": "string",
			"control": "text"
		},
		"instructor": {
			"type": "object",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				},
				"title": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"provider": {
			"type": "string",
			"control": "text"
		},
		"price": {
			"type": "object",
			"control": "fieldset",
			"fields": {
				"current": {
					"type": "number",
					"control": "number"
				},
				"original": {
					"type": "number",
					"control": "number"
				},
				"currency": {
					"type": "string",
					"control": "text"
				},
				"discountText": {
					"type": "string",
					"control": "text"
				}
			}
		},
		"prerequisites": {
			"type": "array",
			"items": {
				"fields": {
					"text": {
						"type": "string",
						"control": "text"
					},
					"icon": {
						"type": "select",
						"lookup": "ICON_NAMES",
						"control": "select"
					},
					"href": {
						"type": "url",
						"control": "url"
					},
					"itemprop": {
						"type": "string",
						"control": "text"
					}
				},
				"scalar": "text"
			},
			"control": "repeater"
		},
		"learningOutcomes": {
			"type": "array",
			"items": {
				"fields": {
					"text": {
						"type": "string",
						"control": "text"
					},
					"icon": {
						"type": "select",
						"lookup": "ICON_NAMES",
						"control": "select"
					},
					"href": {
						"type": "url",
						"control": "url"
					},
					"itemprop": {
						"type": "string",
						"control": "text"
					}
				},
				"scalar": "text"
			},
			"control": "repeater"
		}
	},
	"booking": {
		"serviceName": {
			"type": "string",
			"control": "text"
		},
		"venue": {
			"type": "string",
			"control": "text"
		},
		"capacity": {
			"type": "number",
			"control": "number"
		},
		"duration": {
			"type": "string",
			"control": "text"
		},
		"price": {
			"type": "object",
			"fields": {
				"hourlyRate": {
					"type": "number",
					"control": "number"
				},
				"currency": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"amenities": {
			"type": "array",
			"items": {
				"fields": {
					"text": {
						"type": "string",
						"control": "text"
					},
					"icon": {
						"type": "select",
						"lookup": "ICON_NAMES",
						"control": "select"
					},
					"href": {
						"type": "url",
						"control": "url"
					},
					"itemprop": {
						"type": "string",
						"control": "text"
					}
				},
				"scalar": "text"
			},
			"control": "repeater"
		},
		"cancellationPolicy": {
			"type": "text",
			"control": "textarea"
		},
		"specialRequests": {
			"type": "text",
			"control": "textarea"
		}
	},
	"poll": {
		"options": {
			"type": "array",
			"items": {
				"fields": {
					"headline": {
						"type": "string",
						"control": "text"
					},
					"votes": {
						"type": "number",
						"control": "number"
					}
				}
			},
			"control": "repeater"
		},
		"totalVotes": {
			"type": "number",
			"control": "number"
		},
		"closes": {
			"type": "date",
			"control": "date"
		},
		"closesDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		}
	},
	"profile": {
		"jobTitle": {
			"type": "string",
			"note": "subheadline slot",
			"control": "text"
		},
		"organization": {
			"type": "string",
			"note": "subheadline slot",
			"control": "text"
		},
		"location": {
			"type": "string",
			"control": "text"
		},
		"contacts": {
			"type": "array",
			"items": {
				"fields": {
					"type": {
						"type": "select",
						"lookup": "CONTACT_KINDS",
						"control": "select"
					},
					"value": {
						"type": "string",
						"control": "text"
					},
					"label": {
						"type": "string",
						"control": "text"
					}
				}
			},
			"control": "repeater"
		},
		"memberOf": {
			"type": "object",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				},
				"url": {
					"type": "url",
					"control": "url"
				},
				"type": {
					"type": "select",
					"lookup": "MEMBER_OF_TYPES",
					"control": "select"
				}
			},
			"note": "a team or club: \"Plays for\" when the type is SportsTeam",
			"control": "fieldset"
		}
	},
	"faq": {
		"items": {
			"type": "array",
			"items": {
				"fields": {
					"question": {
						"type": "string",
						"control": "text"
					},
					"answer": {
						"type": "text",
						"control": "textarea"
					}
				}
			},
			"ref": {
				"types": [
					"content"
				],
				"project": {
					"question": "headline",
					"answer": "summary"
				}
			},
			"note": "→ accordion; rows may be { \"$ref\": \"card/<id>\" } references to shared content cards",
			"control": "repeater"
		}
	},
	"quote": {},
	"timeline": {
		"items": {
			"type": "array",
			"items": {
				"fields": {
					"date": {
						"type": "date",
						"control": "date"
					},
					"endDate": {
						"type": "date",
						"control": "date"
					},
					"headline": {
						"type": "string",
						"control": "text"
					},
					"location": {
						"type": "string",
						"control": "text"
					},
					"locationUrl": {
						"type": "url",
						"control": "url"
					},
					"text": {
						"type": "text",
						"control": "textarea"
					},
					"theme": {
						"type": "select",
						"lookup": "HUES",
						"control": "select"
					}
				}
			},
			"control": "repeater"
		},
		"locationUrl": {
			"type": "url",
			"note": "emits a VirtualLocation",
			"control": "url"
		}
	},
	"gallery": {
		"albumName": {
			"type": "string",
			"control": "text"
		},
		"totalCount": {
			"type": "number",
			"control": "number"
		},
		"license": {
			"type": "url",
			"control": "url"
		},
		"acquireLicensePage": {
			"type": "url",
			"control": "url"
		},
		"creator": {
			"type": "string",
			"control": "text"
		},
		"creditText": {
			"type": "string",
			"control": "text"
		},
		"copyrightNotice": {
			"type": "string",
			"control": "text"
		}
	},
	"statistic": {
		"metricName": {
			"type": "string",
			"control": "text"
		},
		"currentValue": {
			"type": "number",
			"control": "number"
		},
		"displayValue": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"unit": {
			"type": "string",
			"control": "text"
		},
		"trend": {
			"type": "string",
			"control": "text"
		},
		"trendPercentage": {
			"type": "number",
			"control": "number"
		},
		"comparisonPeriod": {
			"type": "string",
			"control": "text"
		},
		"note": {
			"type": "text",
			"control": "textarea"
		}
	},
	"achievement": {
		"status": {
			"type": "string",
			"control": "text"
		},
		"issuingOrganization": {
			"type": "string",
			"control": "text"
		},
		"dateEarned": {
			"type": "date",
			"control": "date"
		},
		"dateEarnedDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"expirationDate": {
			"type": "date",
			"control": "date"
		},
		"expirationDateDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"skillLevel": {
			"type": "string",
			"control": "text"
		},
		"credentialId": {
			"type": "string",
			"label": "Credential ID",
			"control": "text"
		},
		"verificationUrl": {
			"type": "url",
			"control": "url"
		}
	},
	"goal": {
		"status": {
			"type": "select",
			"lookup": "GOAL_STATUS",
			"note": "mapped to ActionStatusType URLs; anything else emits no actionStatus",
			"control": "select"
		},
		"startDate": {
			"type": "date",
			"control": "date"
		},
		"endDate": {
			"type": "date",
			"control": "date"
		},
		"dateRangeDisplay": {
			"type": "string",
			"display": true,
			"noBase": true,
			"control": "text"
		},
		"agentName": {
			"type": "string",
			"note": "agent → Person",
			"control": "text"
		},
		"target": {
			"type": "object",
			"note": "→ QuantitativeValue (the goal)",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				},
				"value": {
					"type": "number",
					"control": "number"
				},
				"unitText": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"current": {
			"type": "object",
			"note": "→ QuantitativeValue (progress so far)",
			"fields": {
				"value": {
					"type": "number",
					"control": "number"
				},
				"unitText": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"progressLabel": {
			"type": "string",
			"note": "the ring's small caption",
			"control": "text"
		},
		"progressDisplay": {
			"type": "string",
			"display": true,
			"noBase": true,
			"note": "human line, e.g. \"6 of 10 minutes\"",
			"control": "text"
		},
		"hue": {
			"type": "select",
			"lookup": "HUES",
			"note": "ring theme; unknown values drop the attribute",
			"control": "select"
		}
	},
	"announcement": {
		"announcementType": {
			"type": "string",
			"control": "text"
		},
		"priority": {
			"type": "string",
			"control": "text"
		},
		"priorityDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"effectiveDate": {
			"type": "object",
			"fields": {
				"start": {
					"type": "date",
					"control": "date"
				},
				"startDisplay": {
					"type": "string",
					"display": true,
					"control": "text"
				},
				"end": {
					"type": "date",
					"control": "date"
				},
				"endDisplay": {
					"type": "string",
					"display": true,
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"targetAudience": {
			"type": "string",
			"control": "text"
		},
		"actionRequired": {
			"type": "text",
			"control": "textarea"
		}
	},
	"business": {
		"subtype": {
			"type": "select",
			"lookup": "SUBTYPES.business",
			"control": "select"
		},
		"businessType": {
			"type": "string",
			"note": "legacy alias — subtype wins; new content should not write it",
			"control": "text"
		},
		"address": {
			"type": "object",
			"control": "fieldset",
			"fields": {
				"streetAddress": {
					"type": "string",
					"control": "text"
				},
				"postalCode": {
					"type": "string",
					"control": "text"
				},
				"addressLocality": {
					"type": "string",
					"control": "text"
				},
				"addressRegion": {
					"type": "string",
					"control": "text"
				},
				"addressCountry": {
					"type": "string",
					"control": "text"
				}
			}
		},
		"geo": {
			"type": "object",
			"control": "geopoint",
			"fields": {
				"latitude": {
					"type": "number",
					"control": "number"
				},
				"longitude": {
					"type": "number",
					"control": "number"
				},
				"url": {
					"type": "url",
					"control": "url"
				},
				"links": {
					"type": "array",
					"open": true,
					"note": "external-map row: provider ids (google · apple · osm) or {provider, label?, url?}",
					"control": "repeater"
				}
			}
		},
		"telephone": {
			"type": "string",
			"control": "tel"
		},
		"email": {
			"type": "string",
			"control": "email"
		},
		"website": {
			"type": "url",
			"control": "url"
		},
		"priceRange": {
			"type": "string",
			"control": "text"
		},
		"rating": {
			"type": "object",
			"control": "fieldset",
			"fields": {
				"value": {
					"type": "number",
					"label": "Rating",
					"control": "number"
				},
				"max": {
					"type": "number",
					"note": "default 5",
					"control": "number"
				},
				"count": {
					"type": "number",
					"control": "number"
				}
			}
		},
		"sameAs": {
			"type": "array",
			"items": {
				"type": "url",
				"control": "url"
			},
			"control": "repeater"
		},
		"foundingDate": {
			"type": "date",
			"control": "date"
		},
		"openingHours": {
			"type": "array",
			"items": {
				"fields": {
					"schema": {
						"type": "string",
						"note": "e.g. Mo-Fr 09:00-17:00",
						"control": "text"
					},
					"days": {
						"type": "string",
						"control": "text"
					},
					"time": {
						"type": "string",
						"control": "text"
					},
					"display": {
						"type": "string",
						"display": true,
						"control": "text"
					}
				}
			},
			"control": "repeater"
		}
	},
	"comparison": {
		"items": {
			"type": "array",
			"items": {
				"fields": {
					"name": {
						"type": "string",
						"control": "text"
					},
					"price": {
						"type": "string",
						"control": "text"
					},
					"image": {
						"type": "url",
						"control": "url"
					},
					"score": {
						"type": "number",
						"control": "number"
					},
					"scoreDisplay": {
						"type": "string",
						"display": true,
						"control": "text"
					}
				}
			},
			"control": "repeater"
		},
		"recommendation": {
			"type": "string",
			"control": "text"
		},
		"summary": {
			"type": "text",
			"control": "textarea"
		}
	},
	"contact": {
		"contactType": {
			"type": "string",
			"control": "text"
		},
		"department": {
			"type": "string",
			"control": "text"
		},
		"availableHours": {
			"type": "string",
			"control": "text"
		},
		"availableHoursDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"responseTime": {
			"type": "string",
			"control": "text"
		},
		"languages": {
			"type": "array",
			"items": {
				"type": "string",
				"control": "text"
			},
			"also": [
				"string"
			],
			"note": "array OR comma-separated string",
			"control": "repeater"
		},
		"contactMethods": {
			"type": "array",
			"items": {
				"fields": {
					"type": {
						"type": "select",
						"lookup": "CONTACT_KINDS",
						"control": "select"
					},
					"value": {
						"type": "string",
						"control": "text"
					},
					"label": {
						"type": "string",
						"control": "text"
					}
				}
			},
			"control": "repeater"
		}
	},
	"location": {
		"subtype": {
			"type": "select",
			"lookup": "SUBTYPES.location",
			"control": "select"
		},
		"address": {
			"type": "object",
			"control": "fieldset",
			"fields": {
				"streetAddress": {
					"type": "string",
					"control": "text"
				},
				"postalCode": {
					"type": "string",
					"control": "text"
				},
				"addressLocality": {
					"type": "string",
					"control": "text"
				},
				"addressRegion": {
					"type": "string",
					"control": "text"
				},
				"addressCountry": {
					"type": "string",
					"control": "text"
				}
			}
		},
		"geo": {
			"type": "object",
			"control": "geopoint",
			"note": "also feeds the map frame and the external-map link row",
			"fields": {
				"latitude": {
					"type": "number",
					"control": "number"
				},
				"longitude": {
					"type": "number",
					"control": "number"
				},
				"url": {
					"type": "url",
					"control": "url"
				},
				"links": {
					"type": "array",
					"open": true,
					"note": "external-map row: provider ids (google · apple · osm) or {provider, label?, url?}",
					"control": "repeater"
				}
			}
		},
		"openingHours": {
			"type": "array",
			"items": {
				"fields": {
					"schema": {
						"type": "string",
						"note": "e.g. Mo-Fr 09:00-17:00",
						"control": "text"
					},
					"days": {
						"type": "string",
						"control": "text"
					},
					"time": {
						"type": "string",
						"control": "text"
					},
					"display": {
						"type": "string",
						"display": true,
						"control": "text"
					}
				}
			},
			"control": "repeater"
		},
		"hours": {
			"type": "string",
			"note": "plain-string alternative to openingHours",
			"control": "text"
		},
		"contact": {
			"type": "string",
			"control": "text"
		},
		"amenities": {
			"type": "array",
			"items": {
				"fields": {
					"text": {
						"type": "string",
						"control": "text"
					},
					"icon": {
						"type": "select",
						"lookup": "ICON_NAMES",
						"control": "select"
					},
					"href": {
						"type": "url",
						"control": "url"
					},
					"itemprop": {
						"type": "string",
						"control": "text"
					}
				},
				"scalar": "text"
			},
			"control": "repeater"
		}
	},
	"places": {
		"kind": {
			"type": "select",
			"lookup": "PLACE_KINDS",
			"control": "select"
		},
		"items": {
			"type": "array",
			"open": true,
			"ref": {
				"types": [
					"realestate"
				],
				"project": {
					"type": "details.property.type",
					"price": "details.price",
					"floorSize": "details.property.floorSize",
					"numberOfBedrooms": "details.property.bedrooms",
					"numberOfRooms": "details.property.rooms",
					"yearBuilt": "details.property.yearBuilt"
				}
			},
			"note": "shape depends on kind — LocalBusiness rows (name, url, branchCode, geo, address, telephone, openingHours[]) or residence rows (type ∈ RESIDENCE_TYPES, name, url, image, imageAlt, datePosted, price{amount,currency}, geo, address, floorSize, numberOfBedrooms, numberOfRooms, yearBuilt); residence rows may be { \"$ref\": \"card/<id>\" } references to realestate cards with per-context keys inline",
			"control": "repeater"
		},
		"center": {
			"type": "object",
			"control": "geopoint",
			"note": "map centre — NOT details.geo",
			"fields": {
				"latitude": {
					"type": "number",
					"control": "number"
				},
				"longitude": {
					"type": "number",
					"control": "number"
				},
				"url": {
					"type": "url",
					"control": "url"
				}
			}
		},
		"regionDisplay": {
			"type": "string",
			"display": true,
			"noBase": true,
			"control": "text"
		},
		"order": {
			"type": "select",
			"lookup": "ITEM_LIST_ORDERS",
			"control": "select"
		},
		"ordered": {
			"type": "boolean",
			"control": "toggle"
		},
		"description": {
			"type": "text",
			"control": "textarea"
		},
		"list": {
			"type": "string",
			"note": "\"sr\" renders the list screen-reader-only",
			"control": "text"
		},
		"slides": {
			"type": "boolean",
			"note": "turns the frame into a carousel",
			"control": "toggle"
		},
		"slide": {
			"type": "object",
			"requires": "slides",
			"fields": {
				"variant": {
					"type": "string",
					"control": "text"
				},
				"media": {
					"type": "string",
					"control": "text"
				},
				"content": {
					"type": "string",
					"control": "text"
				},
				"cta": {
					"type": "string",
					"label": "CTA",
					"control": "text"
				}
			},
			"control": "fieldset"
		}
	},
	"filelist": {
		"files": {
			"type": "array",
			"items": {
				"fields": {
					"name": {
						"type": "string",
						"control": "text"
					},
					"type": {
						"type": "select",
						"lookup": "FILE_TYPES",
						"control": "select"
					},
					"size": {
						"type": "string",
						"note": "human string, e.g. 2.4 MB",
						"control": "text"
					},
					"url": {
						"type": "url",
						"control": "url"
					},
					"download": {
						"type": "string",
						"note": "download filename; empty = bare download attribute",
						"control": "text"
					}
				}
			},
			"control": "repeater"
		},
		"description": {
			"type": "text",
			"note": "fallback only — the envelope summary owns description when filled",
			"control": "textarea"
		},
		"note": {
			"type": "text",
			"control": "textarea"
		}
	},
	"membership": {
		"price": {
			"type": "object",
			"fields": {
				"monthly": {
					"type": "number",
					"control": "number"
				},
				"yearly": {
					"type": "number",
					"control": "number"
				},
				"currency": {
					"type": "string",
					"control": "text"
				},
				"savings": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"trialPeriod": {
			"type": "string",
			"control": "text"
		},
		"trialText": {
			"type": "string",
			"control": "text"
		},
		"features": {
			"type": "array",
			"items": {
				"type": "string",
				"control": "text"
			},
			"control": "repeater"
		},
		"limitations": {
			"type": "array",
			"items": {
				"type": "string",
				"control": "text"
			},
			"control": "repeater"
		},
		"isPopular": {
			"type": "boolean",
			"control": "toggle"
		},
		"popularText": {
			"type": "string",
			"control": "text"
		}
	},
	"social": {
		"subtype": {
			"type": "select",
			"lookup": "SUBTYPES.social",
			"control": "select"
		},
		"platform": {
			"type": "string",
			"control": "text"
		},
		"author": {
			"type": "string",
			"note": "suppressed when the envelope owns it",
			"control": "text"
		}
	},
	"software": {
		"subtype": {
			"type": "select",
			"lookup": "SUBTYPES.software",
			"control": "select"
		},
		"version": {
			"type": "string",
			"control": "text"
		},
		"applicationCategory": {
			"type": "string",
			"control": "text"
		},
		"operatingSystem": {
			"type": "array",
			"items": {
				"type": "string",
				"control": "text"
			},
			"control": "repeater"
		},
		"developer": {
			"type": "object",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				},
				"website": {
					"type": "url",
					"control": "url"
				}
			},
			"control": "fieldset"
		},
		"price": {
			"type": "object",
			"fields": {
				"current": {
					"type": "number",
					"control": "number"
				},
				"currency": {
					"type": "string",
					"control": "text"
				},
				"note": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"fileSize": {
			"type": "string",
			"control": "text"
		},
		"gamePlatform": {
			"type": "array",
			"items": {
				"type": "string",
				"control": "text"
			},
			"note": "VideoGame only",
			"control": "repeater"
		},
		"playMode": {
			"type": "array",
			"items": {
				"type": "select",
				"lookup": "GAME_PLAY_MODES",
				"control": "select"
			},
			"note": "VideoGame only — off-list values dropped",
			"control": "repeater"
		},
		"gameEdition": {
			"type": "string",
			"note": "VideoGame only",
			"control": "text"
		},
		"contentRating": {
			"type": "string",
			"note": "VideoGame only, e.g. PEGI 12",
			"control": "text"
		},
		"numberOfPlayers": {
			"type": "object",
			"note": "VideoGame only → QuantitativeValue",
			"fields": {
				"min": {
					"type": "number",
					"control": "number"
				},
				"max": {
					"type": "number",
					"control": "number"
				}
			},
			"control": "fieldset"
		},
		"systemRequirements": {
			"type": "object",
			"also": [
				"string"
			],
			"note": "one readable line, or {processor, ram, storage}",
			"fields": {
				"processor": {
					"type": "string",
					"control": "text"
				},
				"ram": {
					"type": "string",
					"label": "RAM",
					"control": "text"
				},
				"storage": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		}
	},
	"organization": {
		"subtype": {
			"type": "select",
			"lookup": "SUBTYPES.organization",
			"control": "select"
		},
		"foundingDate": {
			"type": "date",
			"control": "date"
		},
		"foundingDateDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"numberOfEmployees": {
			"type": "number",
			"control": "number"
		},
		"sameAs": {
			"type": "array",
			"items": {
				"type": "url",
				"control": "url"
			},
			"control": "repeater"
		},
		"email": {
			"type": "string",
			"control": "email"
		},
		"headquarters": {
			"type": "object",
			"fields": {
				"address": {
					"type": "object",
					"control": "fieldset",
					"fields": {
						"streetAddress": {
							"type": "string",
							"control": "text"
						},
						"postalCode": {
							"type": "string",
							"control": "text"
						},
						"addressLocality": {
							"type": "string",
							"control": "text"
						},
						"addressRegion": {
							"type": "string",
							"control": "text"
						},
						"addressCountry": {
							"type": "string",
							"control": "text"
						}
					}
				},
				"geo": {
					"type": "object",
					"control": "geopoint",
					"fields": {
						"latitude": {
							"type": "number",
							"control": "number"
						},
						"longitude": {
							"type": "number",
							"control": "number"
						},
						"url": {
							"type": "url",
							"control": "url"
						},
						"links": {
							"type": "array",
							"open": true,
							"note": "external-map row: provider ids (google · apple · osm) or {provider, label?, url?}",
							"control": "repeater"
						}
					}
				}
			},
			"control": "fieldset"
		},
		"offices": {
			"type": "array",
			"items": {
				"fields": {
					"name": {
						"type": "string",
						"control": "text"
					},
					"address": {
						"type": "object",
						"control": "fieldset",
						"fields": {
							"streetAddress": {
								"type": "string",
								"control": "text"
							},
							"postalCode": {
								"type": "string",
								"control": "text"
							},
							"addressLocality": {
								"type": "string",
								"control": "text"
							},
							"addressRegion": {
								"type": "string",
								"control": "text"
							},
							"addressCountry": {
								"type": "string",
								"control": "text"
							}
						}
					},
					"geo": {
						"type": "object",
						"control": "geopoint",
						"fields": {
							"latitude": {
								"type": "number",
								"control": "number"
							},
							"longitude": {
								"type": "number",
								"control": "number"
							},
							"url": {
								"type": "url",
								"control": "url"
							},
							"links": {
								"type": "array",
								"open": true,
								"note": "external-map row: provider ids (google · apple · osm) or {provider, label?, url?}",
								"control": "repeater"
							}
						}
					},
					"telephone": {
						"type": "string",
						"control": "tel"
					},
					"email": {
						"type": "string",
						"control": "email"
					},
					"openingHours": {
						"type": "array",
						"items": {
							"fields": {
								"schema": {
									"type": "string",
									"note": "e.g. Mo-Fr 09:00-17:00",
									"control": "text"
								},
								"days": {
									"type": "string",
									"control": "text"
								},
								"time": {
									"type": "string",
									"control": "text"
								},
								"display": {
									"type": "string",
									"display": true,
									"control": "text"
								}
							}
						},
						"control": "repeater"
					}
				}
			},
			"control": "repeater"
		},
		"sport": {
			"type": "string",
			"requires": "subtype",
			"note": "SportsTeam / SportsOrganization only",
			"control": "text"
		},
		"coach": {
			"type": "object",
			"requires": "subtype",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				}
			},
			"note": "SportsTeam only: a Person",
			"control": "fieldset"
		},
		"athletes": {
			"type": "array",
			"requires": "subtype",
			"items": {
				"fields": {
					"name": {
						"type": "string",
						"control": "text"
					},
					"position": {
						"type": "string",
						"note": "Person.jobTitle",
						"control": "text"
					}
				}
			},
			"note": "SportsTeam only: athlete → Person",
			"control": "repeater"
		}
	},
	"video": {
		"durationDisplay": {
			"type": "string",
			"display": true,
			"noBase": true,
			"note": "the machine duration lives on the media item",
			"control": "text"
		},
		"viewsDisplay": {
			"type": "string",
			"display": true,
			"noBase": true,
			"control": "text"
		},
		"creator": {
			"type": "object",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		}
	},
	"howto": {
		"totalTime": {
			"type": "string",
			"note": "ISO 8601 duration",
			"control": "text"
		},
		"estimatedCost": {
			"type": "object",
			"fields": {
				"value": {
					"type": "number",
					"control": "number"
				},
				"currency": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"difficulty": {
			"type": "string",
			"control": "text"
		},
		"supplies": {
			"type": "array",
			"items": {
				"type": "string",
				"control": "text"
			},
			"control": "repeater"
		},
		"tools": {
			"type": "array",
			"items": {
				"type": "string",
				"control": "text"
			},
			"control": "repeater"
		},
		"steps": {
			"type": "array",
			"items": {
				"fields": {
					"name": {
						"type": "string",
						"control": "text"
					},
					"text": {
						"type": "text",
						"control": "textarea"
					}
				}
			},
			"note": "→ accordion",
			"control": "repeater"
		}
	},
	"qa": {
		"question": {
			"type": "text",
			"control": "textarea"
		},
		"upvotes": {
			"type": "number",
			"control": "number"
		},
		"answers": {
			"type": "array",
			"items": {
				"fields": {
					"text": {
						"type": "text",
						"control": "textarea"
					},
					"author": {
						"type": "string",
						"control": "text"
					},
					"upvotes": {
						"type": "number",
						"control": "number"
					},
					"accepted": {
						"type": "boolean",
						"control": "toggle"
					}
				}
			},
			"control": "repeater"
		}
	},
	"podcast": {
		"seriesName": {
			"type": "string",
			"control": "text"
		},
		"episodeNumber": {
			"type": "number",
			"control": "number"
		},
		"duration": {
			"type": "string",
			"note": "ISO 8601 duration",
			"control": "text"
		},
		"durationDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"audioUrl": {
			"type": "url",
			"control": "url"
		}
	},
	"movie": {
		"dateReleased": {
			"type": "date",
			"control": "date"
		},
		"dateReleasedDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"duration": {
			"type": "string",
			"note": "ISO 8601 duration",
			"control": "text"
		},
		"durationDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"contentRating": {
			"type": "string",
			"control": "text"
		},
		"rating": {
			"type": "object",
			"control": "fieldset",
			"fields": {
				"value": {
					"type": "number",
					"label": "Rating",
					"control": "number"
				},
				"max": {
					"type": "number",
					"note": "default 5",
					"control": "number"
				},
				"count": {
					"type": "number",
					"control": "number"
				}
			}
		},
		"director": {
			"type": "object",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				},
				"label": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"actors": {
			"type": "array",
			"items": {
				"type": "string",
				"control": "text"
			},
			"control": "repeater"
		}
	},
	"movieseries": {
		"startDate": {
			"type": "date",
			"note": "first film — the CreativeWorkSeries property",
			"control": "date"
		},
		"endDate": {
			"type": "date",
			"note": "last film; omit for an open-ended series",
			"control": "date"
		},
		"movieCount": {
			"type": "number",
			"note": "prose only — no count property on the type",
			"control": "number"
		},
		"productionCompany": {
			"type": "string",
			"control": "text"
		},
		"rating": {
			"type": "object",
			"control": "fieldset",
			"fields": {
				"value": {
					"type": "number",
					"label": "Rating",
					"control": "number"
				},
				"max": {
					"type": "number",
					"note": "default 5",
					"control": "number"
				},
				"count": {
					"type": "number",
					"control": "number"
				}
			}
		},
		"director": {
			"type": "object",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				},
				"label": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"actors": {
			"type": "array",
			"items": {
				"type": "string",
				"control": "text"
			},
			"control": "repeater"
		},
		"ordered": {
			"type": "boolean",
			"note": "default TRUE — films ascend",
			"control": "toggle"
		},
		"movies": {
			"type": "array",
			"items": {
				"fields": {
					"position": {
						"type": "number",
						"control": "number"
					},
					"name": {
						"type": "string",
						"control": "text"
					},
					"datePublished": {
						"type": "date",
						"note": "the visible year is derived from it",
						"control": "date"
					},
					"url": {
						"type": "url",
						"note": "renders the row as a crawlable itemprop=\"url\" anchor",
						"control": "url"
					}
				}
			},
			"note": "one hasPart → Movie scope per row",
			"control": "repeater"
		}
	},
	"book": {
		"isbn": {
			"type": "string",
			"label": "ISBN",
			"note": "shown raw — the page carries the format-detection meta (schema.md § Book)",
			"control": "text"
		},
		"datePublished": {
			"type": "date",
			"control": "date"
		},
		"datePublishedDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"numberOfPages": {
			"type": "number",
			"control": "number"
		},
		"bookFormat": {
			"type": "select",
			"lookup": "BOOK_FORMATS",
			"control": "select"
		},
		"bookFormatDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"publisher": {
			"type": "string",
			"control": "text"
		},
		"rating": {
			"type": "object",
			"control": "fieldset",
			"fields": {
				"value": {
					"type": "number",
					"label": "Rating",
					"control": "number"
				},
				"max": {
					"type": "number",
					"note": "default 5",
					"control": "number"
				},
				"count": {
					"type": "number",
					"control": "number"
				}
			}
		},
		"price": {
			"type": "object",
			"control": "fieldset",
			"fields": {
				"current": {
					"type": "number",
					"control": "number"
				},
				"original": {
					"type": "number",
					"control": "number"
				},
				"currency": {
					"type": "string",
					"control": "text"
				},
				"discountText": {
					"type": "string",
					"control": "text"
				}
			}
		}
	},
	"bookseries": {
		"startDate": {
			"type": "date",
			"note": "first volume — the CreativeWorkSeries property",
			"control": "date"
		},
		"endDate": {
			"type": "date",
			"note": "last volume; omit for an open-ended series",
			"control": "date"
		},
		"bookCount": {
			"type": "number",
			"note": "prose only — no count property on the type",
			"control": "number"
		},
		"publisher": {
			"type": "string",
			"control": "text"
		},
		"rating": {
			"type": "object",
			"control": "fieldset",
			"fields": {
				"value": {
					"type": "number",
					"label": "Rating",
					"control": "number"
				},
				"max": {
					"type": "number",
					"note": "default 5",
					"control": "number"
				},
				"count": {
					"type": "number",
					"control": "number"
				}
			}
		},
		"ordered": {
			"type": "boolean",
			"note": "default TRUE — volumes ascend",
			"control": "toggle"
		},
		"books": {
			"type": "array",
			"items": {
				"fields": {
					"position": {
						"type": "number",
						"control": "number"
					},
					"name": {
						"type": "string",
						"control": "text"
					},
					"datePublished": {
						"type": "date",
						"note": "the visible year is derived from it",
						"control": "date"
					},
					"isbn": {
						"type": "string",
						"label": "ISBN",
						"note": "machine-only — no visible digits",
						"control": "text"
					},
					"url": {
						"type": "url",
						"note": "renders the row as a crawlable itemprop=\"url\" anchor",
						"control": "url"
					}
				}
			},
			"note": "one hasPart → Book scope per row",
			"control": "repeater"
		}
	},
	"dataset": {
		"license": {
			"type": "url",
			"control": "url"
		},
		"licenseDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"temporalCoverage": {
			"type": "string",
			"note": "ISO 8601 interval",
			"control": "text"
		},
		"temporalCoverageDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"spatialCoverage": {
			"type": "string",
			"control": "text"
		},
		"variableMeasured": {
			"type": "array",
			"items": {
				"type": "string",
				"control": "text"
			},
			"control": "repeater"
		},
		"distribution": {
			"type": "array",
			"items": {
				"fields": {
					"format": {
						"type": "string",
						"control": "text"
					},
					"url": {
						"type": "url",
						"control": "url"
					},
					"size": {
						"type": "string",
						"control": "text"
					}
				}
			},
			"control": "repeater"
		}
	},
	"claim": {
		"claim": {
			"type": "text",
			"control": "textarea"
		},
		"claimant": {
			"type": "string",
			"control": "text"
		},
		"reviewDate": {
			"type": "date",
			"control": "date"
		},
		"verdict": {
			"type": "object",
			"fields": {
				"value": {
					"type": "number",
					"control": "number"
				},
				"max": {
					"type": "number",
					"control": "number"
				},
				"label": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		}
	},
	"fact": {
		"value": {
			"type": "number",
			"note": "the Observation's value; written in the card's locale and counted up",
			"control": "number"
		},
		"decimals": {
			"type": "select",
			"lookup": "FACT_DECIMALS",
			"note": "how the number is written and counted; none = a whole number",
			"control": "select"
		},
		"countFrom": {
			"type": "number",
			"note": "where the count starts; empty = 0. Last year's figure counts up (or down) to this one",
			"control": "number"
		},
		"qualifier": {
			"type": "string",
			"note": "small, before the number (\"about\", \"only\"); no itemprop",
			"control": "text"
		},
		"unit": {
			"type": "string",
			"note": "unitText, after the number (\"%\")",
			"control": "text"
		},
		"measured": {
			"type": "string",
			"note": "the Observation's name: what was measured; not shown",
			"control": "text"
		},
		"observationDate": {
			"type": "date",
			"note": "the Observation's observationDate; not shown",
			"control": "date"
		},
		"source": {
			"type": "string",
			"note": "the citation's name",
			"control": "text"
		},
		"sourceUrl": {
			"type": "url",
			"note": "the citation's url; the source becomes a link",
			"control": "url"
		},
		"sourceLabel": {
			"type": "string",
			"note": "override for the \"Source\" key",
			"control": "text"
		}
	},
	"loyalty": {
		"hostingOrganization": {
			"type": "string",
			"control": "text"
		},
		"joinUrl": {
			"type": "url",
			"control": "url"
		},
		"joinText": {
			"type": "string",
			"control": "text"
		},
		"joinIcon": {
			"type": "select",
			"lookup": "ICON_NAMES",
			"control": "select"
		},
		"tiers": {
			"type": "array",
			"items": {
				"fields": {
					"name": {
						"type": "string",
						"control": "text"
					},
					"pointsEarned": {
						"type": "number",
						"control": "number"
					},
					"url": {
						"type": "url",
						"control": "url"
					},
					"requirement": {
						"type": "string",
						"control": "text"
					},
					"requirementAmount": {
						"type": "object",
						"fields": {
							"currency": {
								"type": "string",
								"control": "text"
							},
							"value": {
								"type": "number",
								"control": "number"
							}
						},
						"control": "fieldset"
					},
					"requirementNote": {
						"type": "string",
						"control": "text"
					},
					"benefits": {
						"type": "array",
						"items": {
							"fields": {
								"type": {
									"type": "select",
									"lookup": "TIER_BENEFITS",
									"control": "select"
								},
								"text": {
									"type": "string",
									"control": "text"
								}
							}
						},
						"control": "repeater"
					}
				}
			},
			"control": "repeater"
		}
	},
	"quiz": {
		"format": {
			"type": "select",
			"lookup": "QUIZ_FORMATS",
			"note": "falls back to flashcard",
			"control": "select"
		},
		"subject": {
			"type": "string",
			"control": "text"
		},
		"pace": {
			"type": "string",
			"control": "text"
		},
		"inLanguage": {
			"type": "string",
			"note": "BCP 47, when the quiz is not in the page's language: lang on the quiz and the Quiz's inLanguage",
			"control": "text"
		},
		"score": {
			"type": "boolean",
			"note": "multiple-choice: counts the right answers, and adds Try again",
			"control": "toggle"
		},
		"cards": {
			"type": "array",
			"items": {
				"fields": {
					"question": {
						"type": "text",
						"control": "textarea"
					},
					"control": {
						"type": "select",
						"lookup": "QUIZ_CONTROLS",
						"note": "multiple-choice: how the question is answered; falls back to buttons",
						"control": "select"
					},
					"answer": {
						"type": "text",
						"note": "flashcard: the answer. multiple-choice: the explanation, shown once answered (inline markup)",
						"control": "textarea"
					},
					"media": {
						"type": "array",
						"open": true,
						"note": "carousel deck: this question's own frame, a picture or a film, as fields.media; before image",
						"control": "repeater"
					},
					"image": {
						"type": "url",
						"note": "carousel deck: this question's own frame instead of the quiz media",
						"control": "url"
					},
					"imageAlt": {
						"type": "string",
						"control": "text"
					},
					"options": {
						"type": "array",
						"items": {
							"fields": {
								"text": {
									"type": "string",
									"control": "text"
								},
								"correct": {
									"type": "boolean",
									"note": "more than one right option makes checkboxes and an Answer button",
									"control": "toggle"
								},
								"image": {
									"type": "url",
									"note": "control pictures",
									"control": "url"
								},
								"imageAlt": {
									"type": "string",
									"control": "text"
								}
							}
						},
						"control": "repeater"
					},
					"min": {
						"type": "number",
						"note": "slider and dots, whole numbers: default 0",
						"control": "number"
					},
					"max": {
						"type": "number",
						"note": "default 100",
						"control": "number"
					},
					"step": {
						"type": "number",
						"note": "default 1; about 1,000 steps at most",
						"control": "number"
					},
					"start": {
						"type": "number",
						"note": "default min",
						"control": "number"
					},
					"right": {
						"type": "number",
						"note": "the right answer",
						"control": "number"
					},
					"near": {
						"type": "number",
						"note": "this far off still counts as right; default 0",
						"control": "number"
					},
					"unit": {
						"type": "string",
						"control": "text"
					}
				}
			},
			"control": "repeater"
		}
	},
	"service": {
		"serviceType": {
			"type": "string",
			"control": "text"
		},
		"provider": {
			"type": "string",
			"control": "text"
		},
		"areaServed": {
			"type": "string",
			"control": "text"
		},
		"catalog": {
			"type": "object",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				},
				"period": {
					"type": "string",
					"control": "text"
				},
				"items": {
					"type": "array",
					"items": {
						"fields": {
							"name": {
								"type": "string",
								"control": "text"
							},
							"price": {
								"type": "number",
								"control": "number"
							},
							"currency": {
								"type": "string",
								"control": "text"
							},
							"icon": {
								"type": "select",
								"lookup": "ICON_NAMES",
								"control": "select"
							}
						}
					},
					"control": "repeater"
				}
			},
			"control": "fieldset"
		},
		"channel": {
			"type": "object",
			"fields": {
				"languages": {
					"type": "array",
					"items": {
						"type": "string",
						"control": "text"
					},
					"control": "repeater"
				},
				"processingTime": {
					"type": "string",
					"control": "text"
				},
				"url": {
					"type": "url",
					"control": "url"
				},
				"urlText": {
					"type": "string",
					"control": "text"
				},
				"urlIcon": {
					"type": "select",
					"lookup": "ICON_NAMES",
					"control": "select"
				},
				"telephone": {
					"type": "string",
					"control": "tel"
				},
				"contactType": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		}
	},
	"realestate": {
		"property": {
			"type": "object",
			"fields": {
				"type": {
					"type": "select",
					"lookup": "RESIDENCE_TYPES",
					"control": "select"
				},
				"name": {
					"type": "string",
					"control": "text"
				},
				"floorLevel": {
					"type": "string",
					"control": "text"
				},
				"petsAllowed": {
					"type": "boolean",
					"control": "toggle"
				},
				"floorSize": {
					"type": "number",
					"control": "number"
				},
				"floorSizeUnit": {
					"type": "string",
					"note": "UN/CEFACT code, e.g. MTK",
					"control": "text"
				},
				"floorSizeLabel": {
					"type": "string",
					"note": "e.g. m²",
					"control": "text"
				},
				"bedrooms": {
					"type": "number",
					"control": "number"
				},
				"bathrooms": {
					"type": "number",
					"control": "number"
				},
				"rooms": {
					"type": "number",
					"control": "number"
				},
				"yearBuilt": {
					"type": "number",
					"control": "number"
				},
				"address": {
					"type": "object",
					"control": "fieldset",
					"fields": {
						"streetAddress": {
							"type": "string",
							"control": "text"
						},
						"postalCode": {
							"type": "string",
							"control": "text"
						},
						"addressLocality": {
							"type": "string",
							"control": "text"
						},
						"addressRegion": {
							"type": "string",
							"control": "text"
						},
						"addressCountry": {
							"type": "string",
							"control": "text"
						}
					}
				},
				"geo": {
					"type": "object",
					"control": "geopoint",
					"fields": {
						"latitude": {
							"type": "number",
							"control": "number"
						},
						"longitude": {
							"type": "number",
							"control": "number"
						},
						"url": {
							"type": "url",
							"control": "url"
						},
						"links": {
							"type": "array",
							"open": true,
							"note": "external-map row: provider ids (google · apple · osm) or {provider, label?, url?}",
							"control": "repeater"
						}
					}
				},
				"amenities": {
					"type": "array",
					"items": {
						"fields": {
							"text": {
								"type": "string",
								"control": "text"
							},
							"icon": {
								"type": "select",
								"lookup": "ICON_NAMES",
								"control": "select"
							},
							"href": {
								"type": "url",
								"control": "url"
							},
							"itemprop": {
								"type": "string",
								"control": "text"
							}
						},
						"scalar": "text"
					},
					"control": "repeater"
				}
			},
			"control": "fieldset"
		},
		"price": {
			"type": "object",
			"fields": {
				"amount": {
					"type": "number",
					"control": "number"
				},
				"currency": {
					"type": "string",
					"control": "text"
				},
				"note": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"datePosted": {
			"type": "date",
			"control": "date"
		},
		"datePostedDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"agent": {
			"type": "string",
			"control": "text"
		},
		"viewings": {
			"type": "string",
			"control": "text"
		},
		"availability": {
			"type": "select",
			"lookup": "ITEM_AVAILABILITY",
			"control": "select"
		},
		"map": {
			"type": "object",
			"open": true,
			"note": "map provider options, e.g. {key}",
			"control": "fieldset"
		},
		"mapMedia": {
			"type": "object",
			"open": true,
			"note": "the map frame's media item",
			"control": "fieldset"
		}
	},
	"vacationrental": {
		"additionalType": {
			"type": "string",
			"control": "text"
		},
		"identifier": {
			"type": "string",
			"control": "text"
		},
		"brand": {
			"type": "string",
			"control": "text"
		},
		"priceRange": {
			"type": "string",
			"control": "text"
		},
		"checkin": {
			"type": "string",
			"control": "time"
		},
		"checkout": {
			"type": "string",
			"control": "time"
		},
		"checkinDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"checkoutDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"languages": {
			"type": "array",
			"items": {
				"type": "string",
				"control": "text"
			},
			"note": "BCP 47 tags",
			"control": "repeater"
		},
		"rating": {
			"type": "object",
			"control": "fieldset",
			"fields": {
				"value": {
					"type": "number",
					"label": "Rating",
					"control": "number"
				},
				"max": {
					"type": "number",
					"note": "default 5",
					"control": "number"
				},
				"count": {
					"type": "number",
					"control": "number"
				}
			}
		},
		"geo": {
			"type": "object",
			"control": "geopoint",
			"note": "rides the ROOT — this type IS a Place",
			"fields": {
				"latitude": {
					"type": "number",
					"control": "number"
				},
				"longitude": {
					"type": "number",
					"control": "number"
				},
				"url": {
					"type": "url",
					"control": "url"
				},
				"links": {
					"type": "array",
					"open": true,
					"note": "external-map row: provider ids (google · apple · osm) or {provider, label?, url?}",
					"control": "repeater"
				}
			}
		},
		"address": {
			"type": "object",
			"control": "fieldset",
			"fields": {
				"streetAddress": {
					"type": "string",
					"control": "text"
				},
				"postalCode": {
					"type": "string",
					"control": "text"
				},
				"addressLocality": {
					"type": "string",
					"control": "text"
				},
				"addressRegion": {
					"type": "string",
					"control": "text"
				},
				"addressCountry": {
					"type": "string",
					"control": "text"
				}
			}
		},
		"property": {
			"type": "object",
			"note": "→ containsPlace",
			"fields": {
				"additionalType": {
					"type": "string",
					"control": "text"
				},
				"name": {
					"type": "string",
					"control": "text"
				},
				"petsAllowed": {
					"type": "boolean",
					"control": "toggle"
				},
				"floorSize": {
					"type": "number",
					"control": "number"
				},
				"floorSizeUnit": {
					"type": "string",
					"control": "text"
				},
				"floorSizeLabel": {
					"type": "string",
					"control": "text"
				},
				"bedrooms": {
					"type": "number",
					"control": "number"
				},
				"bathrooms": {
					"type": "number",
					"control": "number"
				},
				"rooms": {
					"type": "number",
					"control": "number"
				},
				"sleeps": {
					"type": "number",
					"control": "number"
				},
				"beds": {
					"type": "array",
					"items": {
						"fields": {
							"count": {
								"type": "number",
								"control": "number"
							},
							"type": {
								"type": "string",
								"control": "text"
							},
							"icon": {
								"type": "select",
								"lookup": "ICON_NAMES",
								"control": "select"
							}
						}
					},
					"control": "repeater"
				},
				"amenities": {
					"type": "array",
					"items": {
						"fields": {
							"text": {
								"type": "string",
								"control": "text"
							},
							"icon": {
								"type": "select",
								"lookup": "ICON_NAMES",
								"control": "select"
							},
							"href": {
								"type": "url",
								"control": "url"
							},
							"itemprop": {
								"type": "string",
								"control": "text"
							}
						},
						"scalar": "text"
					},
					"control": "repeater"
				}
			},
			"control": "fieldset"
		},
		"map": {
			"type": "object",
			"open": true,
			"note": "map provider options, e.g. {key}",
			"control": "fieldset"
		},
		"mapMedia": {
			"type": "object",
			"open": true,
			"note": "the map frame's media item",
			"control": "fieldset"
		},
		"reviews": {
			"type": "array",
			"items": {
				"fields": {
					"author": {
						"type": "string",
						"control": "text"
					},
					"rating": {
						"type": "number",
						"control": "number"
					},
					"max": {
						"type": "number",
						"control": "number"
					},
					"datePublished": {
						"type": "date",
						"control": "date"
					},
					"dateDisplay": {
						"type": "string",
						"display": true,
						"noBase": true,
						"control": "text"
					},
					"context": {
						"type": "string",
						"control": "text"
					},
					"headline": {
						"type": "string",
						"control": "text"
					},
					"body": {
						"type": "text",
						"control": "textarea"
					}
				}
			},
			"note": "detail pages only",
			"control": "repeater"
		}
	},
	"menu": {
		"note": {
			"type": "text",
			"control": "textarea"
		},
		"sections": {
			"type": "array",
			"items": {
				"fields": {
					"name": {
						"type": "string",
						"control": "text"
					},
					"items": {
						"type": "array",
						"items": {
							"fields": {
								"name": {
									"type": "string",
									"control": "text"
								},
								"price": {
									"type": "number",
									"control": "number"
								},
								"currency": {
									"type": "string",
									"control": "text"
								},
								"label": {
									"type": "string",
									"control": "text"
								},
								"labelTheme": {
									"type": "select",
									"lookup": "HUES",
									"control": "select"
								},
								"labelSize": {
									"type": "string",
									"control": "text"
								},
								"description": {
									"type": "text",
									"control": "textarea"
								},
								"diets": {
									"type": "array",
									"items": {
										"type": "select",
										"lookup": "RESTRICTED_DIETS",
										"control": "select"
									},
									"control": "repeater"
								},
								"nutrition": {
									"type": "object",
									"fields": {
										"calories": {
											"type": "string",
											"note": "an Energy — unit-bearing string, e.g. \"650 calories\"",
											"control": "text"
										},
										"proteinContent": {
											"type": "string",
											"control": "text"
										},
										"servingSize": {
											"type": "string",
											"control": "text"
										}
									},
									"control": "fieldset"
								}
							}
						},
						"control": "repeater"
					}
				}
			},
			"control": "repeater"
		}
	},
	"tvseries": {
		"numberOfSeasons": {
			"type": "number",
			"control": "number"
		},
		"numberOfEpisodes": {
			"type": "number",
			"control": "number"
		},
		"startDate": {
			"type": "date",
			"control": "date"
		},
		"contentRating": {
			"type": "string",
			"control": "text"
		},
		"rating": {
			"type": "object",
			"control": "fieldset",
			"fields": {
				"value": {
					"type": "number",
					"label": "Rating",
					"control": "number"
				},
				"max": {
					"type": "number",
					"note": "default 5",
					"control": "number"
				},
				"count": {
					"type": "number",
					"control": "number"
				}
			}
		},
		"ordered": {
			"type": "boolean",
			"control": "toggle"
		},
		"seasons": {
			"type": "array",
			"items": {
				"fields": {
					"seasonNumber": {
						"type": "number",
						"control": "number"
					},
					"numberOfEpisodes": {
						"type": "number",
						"control": "number"
					},
					"name": {
						"type": "string",
						"control": "text"
					},
					"display": {
						"type": "string",
						"display": true,
						"control": "text"
					}
				}
			},
			"control": "repeater"
		},
		"director": {
			"type": "object",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				},
				"label": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"actors": {
			"type": "array",
			"items": {
				"type": "string",
				"control": "text"
			},
			"control": "repeater"
		}
	},
	"tvepisode": {
		"episodeNumber": {
			"type": "number",
			"control": "number"
		},
		"duration": {
			"type": "string",
			"note": "ISO 8601 duration",
			"control": "text"
		},
		"durationDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"datePublished": {
			"type": "date",
			"control": "date"
		},
		"datePublishedDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"seriesName": {
			"type": "string",
			"control": "text"
		},
		"season": {
			"type": "object",
			"fields": {
				"seasonNumber": {
					"type": "number",
					"control": "number"
				},
				"name": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"director": {
			"type": "object",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				},
				"label": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"actors": {
			"type": "array",
			"items": {
				"type": "string",
				"control": "text"
			},
			"control": "repeater"
		}
	},
	"medical": {
		"specialty": {
			"type": "select",
			"lookup": "MEDICAL_SPECIALTIES",
			"control": "select"
		},
		"lastReviewed": {
			"type": "date",
			"control": "date"
		},
		"lastReviewedDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"reviewedLabel": {
			"type": "string",
			"control": "text"
		},
		"audience": {
			"type": "object",
			"fields": {
				"type": {
					"type": "select",
					"lookup": "MEDICAL_AUDIENCES",
					"control": "select"
				},
				"name": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"about": {
			"type": "object",
			"fields": {
				"type": {
					"type": "select",
					"lookup": "MEDICAL_ABOUT_TYPES",
					"control": "select"
				},
				"name": {
					"type": "string",
					"control": "text"
				},
				"aspects": {
					"type": "array",
					"items": {
						"fields": {
							"type": {
								"type": "select",
								"lookup": "MEDICAL_ASPECTS",
								"control": "select"
							},
							"text": {
								"type": "text",
								"control": "textarea"
							}
						}
					},
					"control": "repeater"
				}
			},
			"control": "fieldset"
		},
		"reviewedBy": {
			"type": "object",
			"control": "fieldset",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				},
				"role": {
					"type": "string",
					"control": "text"
				},
				"avatar": {
					"type": "url",
					"control": "url"
				}
			}
		},
		"disclaimer": {
			"type": "text",
			"control": "textarea"
		}
	},
	"music": {
		"artist": {
			"type": "string",
			"note": "subheadline slot",
			"control": "text"
		},
		"artistUrl": {
			"type": "url",
			"note": "subheadline slot",
			"control": "url"
		},
		"numTracks": {
			"type": "number",
			"control": "number"
		},
		"datePublished": {
			"type": "date",
			"control": "date"
		},
		"datePublishedDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"durationDisplay": {
			"type": "string",
			"display": true,
			"noBase": true,
			"control": "text"
		},
		"productionType": {
			"type": "select",
			"lookup": "ALBUM_PRODUCTION_TYPES",
			"control": "select"
		},
		"releaseType": {
			"type": "select",
			"lookup": "ALBUM_RELEASE_TYPES",
			"control": "select"
		},
		"ordered": {
			"type": "boolean",
			"control": "toggle"
		},
		"tracks": {
			"type": "array",
			"items": {
				"fields": {
					"name": {
						"type": "string",
						"control": "text"
					},
					"position": {
						"type": "number",
						"control": "number"
					},
					"duration": {
						"type": "string",
						"control": "text"
					},
					"durationDisplay": {
						"type": "string",
						"display": true,
						"control": "text"
					},
					"artist": {
						"type": "string",
						"control": "text"
					}
				}
			},
			"control": "repeater"
		},
		"note": {
			"type": "text",
			"control": "textarea"
		}
	},
	"musicgroup": {
		"genres": {
			"type": "array",
			"items": {
				"type": "string",
				"control": "text"
			},
			"control": "repeater"
		},
		"foundingDate": {
			"type": "date",
			"control": "date"
		},
		"foundingDateDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"foundingLocation": {
			"type": "string",
			"control": "text"
		},
		"members": {
			"type": "array",
			"items": {
				"fields": {
					"role": {
						"type": "string",
						"control": "text"
					},
					"name": {
						"type": "string",
						"control": "text"
					}
				}
			},
			"control": "repeater"
		},
		"albums": {
			"type": "array",
			"items": {
				"fields": {
					"name": {
						"type": "string",
						"control": "text"
					},
					"datePublished": {
						"type": "date",
						"control": "date"
					},
					"numTracks": {
						"type": "number",
						"control": "number"
					},
					"url": {
						"type": "url",
						"control": "url"
					},
					"display": {
						"type": "string",
						"display": true,
						"control": "text"
					}
				}
			},
			"control": "repeater"
		},
		"ordered": {
			"type": "boolean",
			"note": "defaults FALSE here",
			"control": "toggle"
		},
		"sameAs": {
			"type": "array",
			"items": {
				"type": "url",
				"control": "url"
			},
			"control": "repeater"
		},
		"note": {
			"type": "text",
			"control": "textarea"
		}
	},
	"glossary": {
		"about": {
			"type": "string",
			"control": "text"
		},
		"note": {
			"type": "text",
			"control": "textarea"
		},
		"terms": {
			"type": "array",
			"items": {
				"fields": {
					"name": {
						"type": "string",
						"control": "text"
					},
					"termCode": {
						"type": "string",
						"control": "text"
					},
					"description": {
						"type": "text",
						"control": "textarea"
					}
				}
			},
			"note": "→ accordion",
			"control": "repeater"
		}
	},
	"podcastseries": {
		"startDate": {
			"type": "date",
			"control": "date"
		},
		"cadence": {
			"type": "string",
			"control": "text"
		},
		"episodeCount": {
			"type": "number",
			"control": "number"
		},
		"feed": {
			"type": "object",
			"fields": {
				"url": {
					"type": "url",
					"control": "url"
				},
				"text": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"host": {
			"type": "object",
			"control": "fieldset",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				},
				"role": {
					"type": "string",
					"control": "text"
				},
				"avatar": {
					"type": "url",
					"control": "url"
				}
			}
		},
		"ordered": {
			"type": "boolean",
			"note": "defaults FALSE",
			"control": "toggle"
		},
		"episodes": {
			"type": "array",
			"items": {
				"fields": {
					"episodeNumber": {
						"type": "number",
						"control": "number"
					},
					"name": {
						"type": "string",
						"control": "text"
					},
					"duration": {
						"type": "string",
						"control": "text"
					},
					"durationDisplay": {
						"type": "string",
						"display": true,
						"control": "text"
					}
				}
			},
			"ref": {
				"types": [
					"podcast"
				],
				"project": {
					"name": "headline",
					"episodeNumber": "details.episodeNumber",
					"duration": "details.duration",
					"durationDisplay": "details.durationDisplay"
				}
			},
			"control": "repeater"
		},
		"note": {
			"type": "text",
			"control": "textarea"
		}
	},
	"comicseries": {
		"startDate": {
			"type": "date",
			"control": "date"
		},
		"endDate": {
			"type": "date",
			"control": "date"
		},
		"cadence": {
			"type": "string",
			"control": "text"
		},
		"issn": {
			"type": "string",
			"label": "ISSN",
			"note": "shown raw — the page carries the format-detection meta",
			"control": "text"
		},
		"issueCount": {
			"type": "number",
			"control": "number"
		},
		"publisher": {
			"type": "string",
			"control": "text"
		}
	},
	"comicissue": {
		"issueNumber": {
			"type": "number",
			"control": "number"
		},
		"datePublished": {
			"type": "date",
			"control": "date"
		},
		"datePublishedDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"pagination": {
			"type": "string",
			"control": "text"
		},
		"variantCover": {
			"type": "string",
			"control": "text"
		},
		"coverPrice": {
			"type": "string",
			"control": "text"
		},
		"price": {
			"type": "object",
			"fields": {
				"current": {
					"type": "number",
					"control": "number"
				},
				"currency": {
					"type": "string",
					"control": "text"
				},
				"availability": {
					"type": "select",
					"lookup": "ITEM_AVAILABILITY",
					"control": "select"
				}
			},
			"control": "fieldset"
		},
		"series": {
			"type": "object",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				},
				"url": {
					"type": "url",
					"control": "url"
				},
				"issn": {
					"type": "string",
					"label": "ISSN",
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"artist": {
			"type": "string",
			"note": "COMIC_ROLES: labelled Art",
			"control": "text"
		},
		"penciler": {
			"type": "string",
			"note": "COMIC_ROLES: labelled Pencils",
			"control": "text"
		},
		"inker": {
			"type": "string",
			"note": "COMIC_ROLES: labelled Inks",
			"control": "text"
		},
		"letterer": {
			"type": "string",
			"note": "COMIC_ROLES: labelled Letters",
			"control": "text"
		},
		"colorist": {
			"type": "string",
			"note": "COMIC_ROLES: labelled Colours",
			"control": "text"
		}
	},
	"artwork": {
		"artist": {
			"type": "object",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				},
				"url": {
					"type": "url",
					"control": "url"
				}
			},
			"control": "fieldset"
		},
		"dateCreated": {
			"type": "string",
			"note": "a year or an ISO date",
			"control": "text"
		},
		"dateCreatedDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"artMedium": {
			"type": "string",
			"control": "text"
		},
		"artworkSurface": {
			"type": "string",
			"control": "text"
		},
		"height": {
			"type": "number",
			"control": "number"
		},
		"width": {
			"type": "number",
			"control": "number"
		},
		"depth": {
			"type": "number",
			"control": "number"
		},
		"unit": {
			"type": "select",
			"lookup": "ARTWORK_UNITS",
			"control": "select"
		},
		"artEdition": {
			"type": "string",
			"note": "for prints and casts, e.g. 12/50",
			"control": "text"
		}
	},
	"workout": {
		"exerciseType": {
			"type": "string",
			"control": "text"
		},
		"activityDuration": {
			"type": "string",
			"note": "ISO 8601 duration, e.g. PT30M",
			"control": "text"
		},
		"activityDurationDisplay": {
			"type": "string",
			"display": true,
			"control": "text"
		},
		"intensity": {
			"type": "string",
			"control": "text"
		},
		"activityFrequency": {
			"type": "string",
			"control": "text"
		},
		"exercises": {
			"type": "array",
			"items": {
				"fields": {
					"name": {
						"type": "string",
						"control": "text"
					},
					"repetitions": {
						"type": "number",
						"control": "number"
					},
					"workload": {
						"type": "string",
						"control": "text"
					},
					"restPeriods": {
						"type": "string",
						"control": "text"
					}
				}
			},
			"note": "each a hasPart ExercisePlan",
			"control": "repeater"
		}
	},
	"artist": {
		"jobTitle": {
			"type": "string",
			"note": "subheadline slot",
			"control": "text"
		},
		"organization": {
			"type": "string",
			"note": "subheadline slot",
			"control": "text"
		},
		"location": {
			"type": "string",
			"control": "text"
		},
		"occupation": {
			"type": "object",
			"fields": {
				"name": {
					"type": "string",
					"control": "text"
				},
				"category": {
					"type": "string",
					"control": "text"
				},
				"since": {
					"type": "string",
					"control": "text"
				}
			},
			"control": "fieldset"
		},
		"awards": {
			"type": "array",
			"items": {
				"type": "string",
				"control": "text"
			},
			"control": "repeater"
		},
		"sameAs": {
			"type": "array",
			"items": {
				"type": "url",
				"control": "url"
			},
			"control": "repeater"
		}
	}
};
export const LOOKUPS = {
	"CONTACT_KINDS": [
		{
			"value": "email",
			"label": "email"
		},
		{
			"value": "phone",
			"label": "phone"
		},
		{
			"value": "url",
			"label": "url"
		}
	],
	"ICON_NAMES": [
		{
			"value": "call",
			"label": "call"
		},
		{
			"value": "mail",
			"label": "mail"
		},
		{
			"value": "location-on",
			"label": "location-on"
		},
		{
			"value": "schedule",
			"label": "schedule"
		},
		{
			"value": "language",
			"label": "language"
		},
		{
			"value": "public",
			"label": "public"
		},
		{
			"value": "bed",
			"label": "bed"
		},
		{
			"value": "king-bed",
			"label": "king-bed"
		},
		{
			"value": "bathtub",
			"label": "bathtub"
		},
		{
			"value": "square-foot",
			"label": "square-foot"
		},
		{
			"value": "meeting-room",
			"label": "meeting-room"
		},
		{
			"value": "groups",
			"label": "groups"
		},
		{
			"value": "pets",
			"label": "pets"
		},
		{
			"value": "pool",
			"label": "pool"
		},
		{
			"value": "wifi",
			"label": "wifi"
		},
		{
			"value": "ac-unit",
			"label": "ac-unit"
		},
		{
			"value": "local-parking",
			"label": "local-parking"
		},
		{
			"value": "kitchen",
			"label": "kitchen"
		},
		{
			"value": "elevator",
			"label": "elevator"
		},
		{
			"value": "balcony",
			"label": "balcony"
		},
		{
			"value": "outdoor-grill",
			"label": "outdoor-grill"
		},
		{
			"value": "local-laundry-service",
			"label": "local-laundry-service"
		},
		{
			"value": "calendar-month",
			"label": "calendar-month"
		},
		{
			"value": "directions-car",
			"label": "directions-car"
		},
		{
			"value": "accessible",
			"label": "accessible"
		},
		{
			"value": "smoke-free",
			"label": "smoke-free"
		},
		{
			"value": "check",
			"label": "check"
		},
		{
			"value": "close",
			"label": "close"
		},
		{
			"value": "star",
			"label": "star"
		},
		{
			"value": "favorite",
			"label": "favorite"
		},
		{
			"value": "tour",
			"label": "tour"
		},
		{
			"value": "landscape",
			"label": "landscape"
		},
		{
			"value": "monitor",
			"label": "monitor"
		},
		{
			"value": "draw",
			"label": "draw"
		},
		{
			"value": "local-cafe",
			"label": "local-cafe"
		},
		{
			"value": "self-improvement",
			"label": "self-improvement"
		},
		{
			"value": "timer",
			"label": "timer"
		},
		{
			"value": "thermostat",
			"label": "thermostat"
		},
		{
			"value": "crib",
			"label": "crib"
		},
		{
			"value": "podcasts",
			"label": "podcasts"
		},
		{
			"value": "deployed-code",
			"label": "deployed-code"
		},
		{
			"value": "backup",
			"label": "backup"
		},
		{
			"value": "support-agent",
			"label": "support-agent"
		},
		{
			"value": "album",
			"label": "album"
		},
		{
			"value": "visibility",
			"label": "visibility"
		},
		{
			"value": "share",
			"label": "share"
		},
		{
			"value": "mode-comment",
			"label": "mode-comment"
		},
		{
			"value": "picture-as-pdf",
			"label": "picture-as-pdf"
		},
		{
			"value": "table-view",
			"label": "table-view"
		},
		{
			"value": "description",
			"label": "description"
		},
		{
			"value": "text-snippet",
			"label": "text-snippet"
		},
		{
			"value": "folder-zip",
			"label": "folder-zip"
		},
		{
			"value": "draft",
			"label": "draft"
		},
		{
			"value": "chevron-left",
			"label": "chevron-left"
		},
		{
			"value": "chevron-right",
			"label": "chevron-right"
		},
		{
			"value": "light-mode",
			"label": "light-mode"
		},
		{
			"value": "mic",
			"label": "mic"
		},
		{
			"value": "content-copy",
			"label": "content-copy"
		},
		{
			"value": "shopping-cart",
			"label": "shopping-cart"
		},
		{
			"value": "play-arrow",
			"label": "play-arrow"
		},
		{
			"value": "rocket-launch",
			"label": "rocket-launch"
		},
		{
			"value": "loyalty",
			"label": "loyalty"
		},
		{
			"value": "event-available",
			"label": "event-available"
		},
		{
			"value": "play-circle",
			"label": "play-circle"
		},
		{
			"value": "rss-feed",
			"label": "rss-feed"
		},
		{
			"value": "school",
			"label": "school"
		},
		{
			"value": "verified",
			"label": "verified"
		},
		{
			"value": "send",
			"label": "send"
		},
		{
			"value": "skillet",
			"label": "skillet"
		},
		{
			"value": "how-to-reg",
			"label": "how-to-reg"
		},
		{
			"value": "request-quote",
			"label": "request-quote"
		},
		{
			"value": "data-object",
			"label": "data-object"
		}
	],
	"SUBTYPES.article": [
		{
			"value": "BlogPosting",
			"label": "Blog posting"
		},
		{
			"value": "TechArticle",
			"label": "Tech article"
		},
		{
			"value": "APIReference",
			"label": "Apireference"
		},
		{
			"value": "ScholarlyArticle",
			"label": "Scholarly article"
		},
		{
			"value": "Report",
			"label": "Report"
		},
		{
			"value": "SatiricalArticle",
			"label": "Satirical article"
		},
		{
			"value": "AdvertiserContentArticle",
			"label": "Advertiser content article"
		}
	],
	"SUBTYPES.news": [
		{
			"value": "ReportageNewsArticle",
			"label": "Reportage news article"
		},
		{
			"value": "OpinionNewsArticle",
			"label": "Opinion news article"
		},
		{
			"value": "AnalysisNewsArticle",
			"label": "Analysis news article"
		},
		{
			"value": "BackgroundNewsArticle",
			"label": "Background news article"
		},
		{
			"value": "ReviewNewsArticle",
			"label": "Review news article"
		}
	],
	"ITEM_AVAILABILITY": [
		{
			"value": "BackOrder",
			"label": "Back order"
		},
		{
			"value": "Discontinued",
			"label": "Discontinued"
		},
		{
			"value": "InStock",
			"label": "In stock"
		},
		{
			"value": "InStoreOnly",
			"label": "In store only"
		},
		{
			"value": "LimitedAvailability",
			"label": "Limited availability"
		},
		{
			"value": "MadeToOrder",
			"label": "Made to order"
		},
		{
			"value": "OnlineOnly",
			"label": "Online only"
		},
		{
			"value": "OutOfStock",
			"label": "Out of stock"
		},
		{
			"value": "PreOrder",
			"label": "Pre-order"
		},
		{
			"value": "PreSale",
			"label": "Pre-sale"
		},
		{
			"value": "Reserved",
			"label": "Reserved"
		},
		{
			"value": "SoldOut",
			"label": "Sold out"
		}
	],
	"PRODUCT_COUNTDOWN": [
		{
			"value": "availabilityStarts",
			"label": "Available from"
		},
		{
			"value": "availabilityEnds",
			"label": "Available until"
		},
		{
			"value": "validUntil",
			"label": "Price valid until"
		}
	],
	"SUBTYPES.product": [
		{
			"value": "ProductGroup",
			"label": "Product group"
		}
	],
	"VARIANT_AXES": [
		{
			"value": "color",
			"label": "color"
		},
		{
			"value": "size",
			"label": "size"
		},
		{
			"value": "material",
			"label": "material"
		},
		{
			"value": "pattern",
			"label": "pattern"
		}
	],
	"VARIANT_CONTROLS": [
		{
			"value": "list",
			"label": "list"
		},
		{
			"value": "buttons",
			"label": "buttons"
		},
		{
			"value": "collage",
			"label": "collage"
		}
	],
	"EVENT_COUNTDOWN": [
		{
			"value": "startDate",
			"label": "Start"
		},
		{
			"value": "endDate",
			"label": "End"
		},
		{
			"value": "offers.availabilityStarts",
			"label": "Tickets on sale"
		},
		{
			"value": "offers.availabilityEnds",
			"label": "Ticket sale ends"
		},
		{
			"value": "offers.validThrough",
			"label": "Ticket valid through"
		}
	],
	"ATTENDANCE_MODES": [
		{
			"value": "Offline",
			"label": "Offline"
		},
		{
			"value": "Online",
			"label": "Online"
		},
		{
			"value": "Mixed",
			"label": "Mixed"
		}
	],
	"SUBTYPES.event": [
		{
			"value": "SportsEvent",
			"label": "Sports event"
		},
		{
			"value": "MusicEvent",
			"label": "Music event"
		},
		{
			"value": "TheaterEvent",
			"label": "Theater event"
		},
		{
			"value": "ScreeningEvent",
			"label": "Screening event"
		},
		{
			"value": "ComedyEvent",
			"label": "Comedy event"
		},
		{
			"value": "DanceEvent",
			"label": "Dance event"
		},
		{
			"value": "ExhibitionEvent",
			"label": "Exhibition event"
		},
		{
			"value": "FoodEvent",
			"label": "Food event"
		},
		{
			"value": "LiteraryEvent",
			"label": "Literary event"
		},
		{
			"value": "BusinessEvent",
			"label": "Business event"
		},
		{
			"value": "EducationEvent",
			"label": "Education event"
		},
		{
			"value": "ChildrensEvent",
			"label": "Childrens event"
		},
		{
			"value": "SocialEvent",
			"label": "Social event"
		},
		{
			"value": "SaleEvent",
			"label": "Sale event"
		},
		{
			"value": "Festival",
			"label": "Festival"
		},
		{
			"value": "Hackathon",
			"label": "Hackathon"
		},
		{
			"value": "PublicationEvent",
			"label": "Publication event"
		},
		{
			"value": "CourseInstance",
			"label": "Course instance"
		},
		{
			"value": "BroadcastEvent",
			"label": "Broadcast event"
		}
	],
	"REVIEWED_TYPES": [
		{
			"value": "Product",
			"label": "Product"
		},
		{
			"value": "Organization",
			"label": "Organization"
		},
		{
			"value": "Service",
			"label": "Service"
		}
	],
	"MEMBER_OF_TYPES": [
		{
			"value": "Organization",
			"label": "Organization"
		},
		{
			"value": "SportsTeam",
			"label": "Sports team"
		},
		{
			"value": "SportsOrganization",
			"label": "Sports organization"
		}
	],
	"HUES": [
		{
			"value": "accent-50",
			"label": "accent-50"
		},
		{
			"value": "accent-100",
			"label": "accent-100"
		},
		{
			"value": "accent-200",
			"label": "accent-200"
		},
		{
			"value": "accent-300",
			"label": "accent-300"
		},
		{
			"value": "accent-400",
			"label": "accent-400"
		},
		{
			"value": "accent-500",
			"label": "accent-500"
		},
		{
			"value": "accent-600",
			"label": "accent-600"
		},
		{
			"value": "accent-700",
			"label": "accent-700"
		},
		{
			"value": "accent-800",
			"label": "accent-800"
		},
		{
			"value": "accent-900",
			"label": "accent-900"
		},
		{
			"value": "accent-950",
			"label": "accent-950"
		},
		{
			"value": "gray-50",
			"label": "gray-50"
		},
		{
			"value": "gray-100",
			"label": "gray-100"
		},
		{
			"value": "gray-200",
			"label": "gray-200"
		},
		{
			"value": "gray-300",
			"label": "gray-300"
		},
		{
			"value": "gray-400",
			"label": "gray-400"
		},
		{
			"value": "gray-500",
			"label": "gray-500"
		},
		{
			"value": "gray-600",
			"label": "gray-600"
		},
		{
			"value": "gray-700",
			"label": "gray-700"
		},
		{
			"value": "gray-800",
			"label": "gray-800"
		},
		{
			"value": "gray-900",
			"label": "gray-900"
		},
		{
			"value": "gray-950",
			"label": "gray-950"
		},
		{
			"value": "red-50",
			"label": "red-50"
		},
		{
			"value": "red-100",
			"label": "red-100"
		},
		{
			"value": "red-200",
			"label": "red-200"
		},
		{
			"value": "red-300",
			"label": "red-300"
		},
		{
			"value": "red-400",
			"label": "red-400"
		},
		{
			"value": "red-500",
			"label": "red-500"
		},
		{
			"value": "red-600",
			"label": "red-600"
		},
		{
			"value": "red-700",
			"label": "red-700"
		},
		{
			"value": "red-800",
			"label": "red-800"
		},
		{
			"value": "red-900",
			"label": "red-900"
		},
		{
			"value": "red-950",
			"label": "red-950"
		},
		{
			"value": "orange-50",
			"label": "orange-50"
		},
		{
			"value": "orange-100",
			"label": "orange-100"
		},
		{
			"value": "orange-200",
			"label": "orange-200"
		},
		{
			"value": "orange-300",
			"label": "orange-300"
		},
		{
			"value": "orange-400",
			"label": "orange-400"
		},
		{
			"value": "orange-500",
			"label": "orange-500"
		},
		{
			"value": "orange-600",
			"label": "orange-600"
		},
		{
			"value": "orange-700",
			"label": "orange-700"
		},
		{
			"value": "orange-800",
			"label": "orange-800"
		},
		{
			"value": "orange-900",
			"label": "orange-900"
		},
		{
			"value": "orange-950",
			"label": "orange-950"
		},
		{
			"value": "yellow-50",
			"label": "yellow-50"
		},
		{
			"value": "yellow-100",
			"label": "yellow-100"
		},
		{
			"value": "yellow-200",
			"label": "yellow-200"
		},
		{
			"value": "yellow-300",
			"label": "yellow-300"
		},
		{
			"value": "yellow-400",
			"label": "yellow-400"
		},
		{
			"value": "yellow-500",
			"label": "yellow-500"
		},
		{
			"value": "yellow-600",
			"label": "yellow-600"
		},
		{
			"value": "yellow-700",
			"label": "yellow-700"
		},
		{
			"value": "yellow-800",
			"label": "yellow-800"
		},
		{
			"value": "yellow-900",
			"label": "yellow-900"
		},
		{
			"value": "yellow-950",
			"label": "yellow-950"
		},
		{
			"value": "green-50",
			"label": "green-50"
		},
		{
			"value": "green-100",
			"label": "green-100"
		},
		{
			"value": "green-200",
			"label": "green-200"
		},
		{
			"value": "green-300",
			"label": "green-300"
		},
		{
			"value": "green-400",
			"label": "green-400"
		},
		{
			"value": "green-500",
			"label": "green-500"
		},
		{
			"value": "green-600",
			"label": "green-600"
		},
		{
			"value": "green-700",
			"label": "green-700"
		},
		{
			"value": "green-800",
			"label": "green-800"
		},
		{
			"value": "green-900",
			"label": "green-900"
		},
		{
			"value": "green-950",
			"label": "green-950"
		},
		{
			"value": "teal-50",
			"label": "teal-50"
		},
		{
			"value": "teal-100",
			"label": "teal-100"
		},
		{
			"value": "teal-200",
			"label": "teal-200"
		},
		{
			"value": "teal-300",
			"label": "teal-300"
		},
		{
			"value": "teal-400",
			"label": "teal-400"
		},
		{
			"value": "teal-500",
			"label": "teal-500"
		},
		{
			"value": "teal-600",
			"label": "teal-600"
		},
		{
			"value": "teal-700",
			"label": "teal-700"
		},
		{
			"value": "teal-800",
			"label": "teal-800"
		},
		{
			"value": "teal-900",
			"label": "teal-900"
		},
		{
			"value": "teal-950",
			"label": "teal-950"
		},
		{
			"value": "cyan-50",
			"label": "cyan-50"
		},
		{
			"value": "cyan-100",
			"label": "cyan-100"
		},
		{
			"value": "cyan-200",
			"label": "cyan-200"
		},
		{
			"value": "cyan-300",
			"label": "cyan-300"
		},
		{
			"value": "cyan-400",
			"label": "cyan-400"
		},
		{
			"value": "cyan-500",
			"label": "cyan-500"
		},
		{
			"value": "cyan-600",
			"label": "cyan-600"
		},
		{
			"value": "cyan-700",
			"label": "cyan-700"
		},
		{
			"value": "cyan-800",
			"label": "cyan-800"
		},
		{
			"value": "cyan-900",
			"label": "cyan-900"
		},
		{
			"value": "cyan-950",
			"label": "cyan-950"
		},
		{
			"value": "blue-50",
			"label": "blue-50"
		},
		{
			"value": "blue-100",
			"label": "blue-100"
		},
		{
			"value": "blue-200",
			"label": "blue-200"
		},
		{
			"value": "blue-300",
			"label": "blue-300"
		},
		{
			"value": "blue-400",
			"label": "blue-400"
		},
		{
			"value": "blue-500",
			"label": "blue-500"
		},
		{
			"value": "blue-600",
			"label": "blue-600"
		},
		{
			"value": "blue-700",
			"label": "blue-700"
		},
		{
			"value": "blue-800",
			"label": "blue-800"
		},
		{
			"value": "blue-900",
			"label": "blue-900"
		},
		{
			"value": "blue-950",
			"label": "blue-950"
		},
		{
			"value": "violet-50",
			"label": "violet-50"
		},
		{
			"value": "violet-100",
			"label": "violet-100"
		},
		{
			"value": "violet-200",
			"label": "violet-200"
		},
		{
			"value": "violet-300",
			"label": "violet-300"
		},
		{
			"value": "violet-400",
			"label": "violet-400"
		},
		{
			"value": "violet-500",
			"label": "violet-500"
		},
		{
			"value": "violet-600",
			"label": "violet-600"
		},
		{
			"value": "violet-700",
			"label": "violet-700"
		},
		{
			"value": "violet-800",
			"label": "violet-800"
		},
		{
			"value": "violet-900",
			"label": "violet-900"
		},
		{
			"value": "violet-950",
			"label": "violet-950"
		},
		{
			"value": "pink-50",
			"label": "pink-50"
		},
		{
			"value": "pink-100",
			"label": "pink-100"
		},
		{
			"value": "pink-200",
			"label": "pink-200"
		},
		{
			"value": "pink-300",
			"label": "pink-300"
		},
		{
			"value": "pink-400",
			"label": "pink-400"
		},
		{
			"value": "pink-500",
			"label": "pink-500"
		},
		{
			"value": "pink-600",
			"label": "pink-600"
		},
		{
			"value": "pink-700",
			"label": "pink-700"
		},
		{
			"value": "pink-800",
			"label": "pink-800"
		},
		{
			"value": "pink-900",
			"label": "pink-900"
		},
		{
			"value": "pink-950",
			"label": "pink-950"
		},
		{
			"value": "white",
			"label": "white"
		},
		{
			"value": "black",
			"label": "black"
		}
	],
	"GOAL_STATUS": [
		{
			"value": "active",
			"label": "active"
		},
		{
			"value": "completed",
			"label": "completed"
		},
		{
			"value": "failed",
			"label": "failed"
		},
		{
			"value": "potential",
			"label": "potential"
		}
	],
	"SUBTYPES.business": [
		{
			"value": "Restaurant",
			"label": "Restaurant"
		},
		{
			"value": "CafeOrCoffeeShop",
			"label": "Cafe or coffee shop"
		},
		{
			"value": "Bakery",
			"label": "Bakery"
		},
		{
			"value": "BarOrPub",
			"label": "Bar or pub"
		},
		{
			"value": "FastFoodRestaurant",
			"label": "Fast food restaurant"
		},
		{
			"value": "IceCreamShop",
			"label": "Ice cream shop"
		},
		{
			"value": "Winery",
			"label": "Winery"
		},
		{
			"value": "Brewery",
			"label": "Brewery"
		},
		{
			"value": "Distillery",
			"label": "Distillery"
		},
		{
			"value": "Store",
			"label": "Store"
		},
		{
			"value": "Hotel",
			"label": "Hotel"
		},
		{
			"value": "Resort",
			"label": "Resort"
		},
		{
			"value": "BedAndBreakfast",
			"label": "Bed and breakfast"
		},
		{
			"value": "Motel",
			"label": "Motel"
		},
		{
			"value": "Hostel",
			"label": "Hostel"
		},
		{
			"value": "Campground",
			"label": "Campground"
		},
		{
			"value": "BeautySalon",
			"label": "Beauty salon"
		},
		{
			"value": "DaySpa",
			"label": "Day spa"
		},
		{
			"value": "HealthClub",
			"label": "Health club"
		},
		{
			"value": "AutoRepair",
			"label": "Auto repair"
		},
		{
			"value": "AutoDealer",
			"label": "Auto dealer"
		},
		{
			"value": "AutoRental",
			"label": "Auto rental"
		},
		{
			"value": "GasStation",
			"label": "Gas station"
		},
		{
			"value": "Dentist",
			"label": "Dentist"
		},
		{
			"value": "MedicalClinic",
			"label": "Medical clinic"
		},
		{
			"value": "Pharmacy",
			"label": "Pharmacy"
		},
		{
			"value": "Physician",
			"label": "Physician"
		},
		{
			"value": "RealEstateAgent",
			"label": "Real estate agent"
		},
		{
			"value": "TravelAgency",
			"label": "Travel agency"
		},
		{
			"value": "Library",
			"label": "Library"
		},
		{
			"value": "GovernmentOffice",
			"label": "Government office"
		},
		{
			"value": "ProfessionalService",
			"label": "Professional service"
		},
		{
			"value": "LegalService",
			"label": "Legal service"
		},
		{
			"value": "Attorney",
			"label": "Attorney"
		},
		{
			"value": "FinancialService",
			"label": "Financial service"
		},
		{
			"value": "AccountingService",
			"label": "Accounting service"
		},
		{
			"value": "InsuranceAgency",
			"label": "Insurance agency"
		},
		{
			"value": "HomeAndConstructionBusiness",
			"label": "Home and construction business"
		},
		{
			"value": "GeneralContractor",
			"label": "General contractor"
		},
		{
			"value": "Plumber",
			"label": "Plumber"
		},
		{
			"value": "Electrician",
			"label": "Electrician"
		},
		{
			"value": "RoofingContractor",
			"label": "Roofing contractor"
		},
		{
			"value": "HVACBusiness",
			"label": "Hvacbusiness"
		},
		{
			"value": "MovingCompany",
			"label": "Moving company"
		},
		{
			"value": "Locksmith",
			"label": "Locksmith"
		},
		{
			"value": "MedicalBusiness",
			"label": "Medical business"
		},
		{
			"value": "Hospital",
			"label": "Hospital"
		},
		{
			"value": "HealthAndBeautyBusiness",
			"label": "Health and beauty business"
		},
		{
			"value": "HairSalon",
			"label": "Hair salon"
		},
		{
			"value": "FoodEstablishment",
			"label": "Food establishment"
		},
		{
			"value": "LodgingBusiness",
			"label": "Lodging business"
		},
		{
			"value": "AutomotiveBusiness",
			"label": "Automotive business"
		},
		{
			"value": "ClothingStore",
			"label": "Clothing store"
		},
		{
			"value": "FurnitureStore",
			"label": "Furniture store"
		},
		{
			"value": "JewelryStore",
			"label": "Jewelry store"
		},
		{
			"value": "Florist",
			"label": "Florist"
		},
		{
			"value": "SelfStorage",
			"label": "Self storage"
		},
		{
			"value": "EntertainmentBusiness",
			"label": "Entertainment business"
		},
		{
			"value": "SportsActivityLocation",
			"label": "Sports activity location"
		},
		{
			"value": "ShoppingCenter",
			"label": "Shopping center"
		}
	],
	"SUBTYPES.location": [
		{
			"value": "TouristAttraction",
			"label": "Tourist attraction"
		},
		{
			"value": "TouristDestination",
			"label": "Tourist destination"
		},
		{
			"value": "LandmarksOrHistoricalBuildings",
			"label": "Landmarks or historical buildings"
		},
		{
			"value": "Accommodation",
			"label": "Accommodation"
		},
		{
			"value": "Apartment",
			"label": "Apartment"
		},
		{
			"value": "House",
			"label": "House"
		},
		{
			"value": "SingleFamilyResidence",
			"label": "Single family residence"
		},
		{
			"value": "Room",
			"label": "Room"
		},
		{
			"value": "Suite",
			"label": "Suite"
		},
		{
			"value": "Residence",
			"label": "Residence"
		},
		{
			"value": "ApartmentComplex",
			"label": "Apartment complex"
		},
		{
			"value": "GatedResidenceCommunity",
			"label": "Gated residence community"
		},
		{
			"value": "CivicStructure",
			"label": "Civic structure"
		},
		{
			"value": "Park",
			"label": "Park"
		},
		{
			"value": "Beach",
			"label": "Beach"
		},
		{
			"value": "Campground",
			"label": "Campground"
		},
		{
			"value": "Church",
			"label": "Church"
		},
		{
			"value": "Museum",
			"label": "Museum"
		},
		{
			"value": "Airport",
			"label": "Airport"
		},
		{
			"value": "TrainStation",
			"label": "Train station"
		},
		{
			"value": "Mountain",
			"label": "Mountain"
		},
		{
			"value": "EventVenue",
			"label": "Event venue"
		},
		{
			"value": "StadiumOrArena",
			"label": "Stadium or arena"
		}
	],
	"PLACE_KINDS": [
		{
			"value": "business",
			"label": "business"
		},
		{
			"value": "residence",
			"label": "residence"
		}
	],
	"ITEM_LIST_ORDERS": [
		{
			"value": "ItemListOrderAscending",
			"label": "Ascending"
		},
		{
			"value": "ItemListOrderDescending",
			"label": "Descending"
		},
		{
			"value": "ItemListUnordered",
			"label": "Unordered"
		}
	],
	"FILE_TYPES": [
		{
			"value": "pdf",
			"label": "PDF"
		},
		{
			"value": "excel",
			"label": "Excel"
		},
		{
			"value": "word",
			"label": "Word"
		},
		{
			"value": "txt",
			"label": "Text"
		},
		{
			"value": "zip",
			"label": "ZIP"
		}
	],
	"SUBTYPES.social": [
		{
			"value": "DiscussionForumPosting",
			"label": "Discussion forum posting"
		},
		{
			"value": "BlogPosting",
			"label": "Blog posting"
		},
		{
			"value": "LiveBlogPosting",
			"label": "Live blog posting"
		}
	],
	"SUBTYPES.software": [
		{
			"value": "MobileApplication",
			"label": "Mobile application"
		},
		{
			"value": "WebApplication",
			"label": "Web application"
		},
		{
			"value": "VideoGame",
			"label": "Video game"
		}
	],
	"GAME_PLAY_MODES": [
		{
			"value": "SinglePlayer",
			"label": "Single player"
		},
		{
			"value": "MultiPlayer",
			"label": "Multi player"
		},
		{
			"value": "CoOp",
			"label": "Co op"
		}
	],
	"SUBTYPES.organization": [
		{
			"value": "NGO",
			"label": "Ngo"
		},
		{
			"value": "Corporation",
			"label": "Corporation"
		},
		{
			"value": "OnlineStore",
			"label": "Online store"
		},
		{
			"value": "OnlineBusiness",
			"label": "Online business"
		},
		{
			"value": "EducationalOrganization",
			"label": "Educational organization"
		},
		{
			"value": "School",
			"label": "School"
		},
		{
			"value": "CollegeOrUniversity",
			"label": "College or university"
		},
		{
			"value": "GovernmentOrganization",
			"label": "Government organization"
		},
		{
			"value": "NewsMediaOrganization",
			"label": "News media organization"
		},
		{
			"value": "MedicalOrganization",
			"label": "Medical organization"
		},
		{
			"value": "ResearchOrganization",
			"label": "Research organization"
		},
		{
			"value": "PerformingGroup",
			"label": "Performing group"
		},
		{
			"value": "MusicGroup",
			"label": "Music group"
		},
		{
			"value": "SportsOrganization",
			"label": "Sports organization"
		},
		{
			"value": "SportsTeam",
			"label": "Sports team"
		},
		{
			"value": "Airline",
			"label": "Airline"
		},
		{
			"value": "LibrarySystem",
			"label": "Library system"
		},
		{
			"value": "WorkersUnion",
			"label": "Workers union"
		},
		{
			"value": "PoliticalParty",
			"label": "Political party"
		},
		{
			"value": "FundingScheme",
			"label": "Funding scheme"
		},
		{
			"value": "Consortium",
			"label": "Consortium"
		},
		{
			"value": "Project",
			"label": "Project"
		}
	],
	"BOOK_FORMATS": [
		{
			"value": "Hardcover",
			"label": "Hardcover"
		},
		{
			"value": "Paperback",
			"label": "Paperback"
		},
		{
			"value": "EBook",
			"label": "E-book"
		},
		{
			"value": "AudiobookFormat",
			"label": "Audiobook"
		},
		{
			"value": "GraphicNovel",
			"label": "Graphic novel"
		}
	],
	"FACT_DECIMALS": [
		{
			"value": "0",
			"label": "Whole number"
		},
		{
			"value": "1",
			"label": "One decimal"
		},
		{
			"value": "2",
			"label": "Two decimals"
		}
	],
	"TIER_BENEFITS": [
		{
			"value": "TierBenefitLoyaltyPoints",
			"label": "Loyalty points"
		},
		{
			"value": "TierBenefitLoyaltyPrice",
			"label": "Member price"
		},
		{
			"value": "TierBenefitLoyaltyReturns",
			"label": "Free returns"
		},
		{
			"value": "TierBenefitLoyaltyShipping",
			"label": "Free shipping"
		}
	],
	"QUIZ_FORMATS": [
		{
			"value": "flashcard",
			"label": "flashcard"
		},
		{
			"value": "multiple-choice",
			"label": "multiple-choice"
		}
	],
	"QUIZ_CONTROLS": [
		{
			"value": "buttons",
			"label": "buttons"
		},
		{
			"value": "pictures",
			"label": "pictures"
		},
		{
			"value": "slider",
			"label": "slider"
		},
		{
			"value": "dots",
			"label": "dots"
		}
	],
	"RESIDENCE_TYPES": [
		{
			"value": "Accommodation",
			"label": "Accommodation"
		},
		{
			"value": "Apartment",
			"label": "Apartment"
		},
		{
			"value": "House",
			"label": "House"
		},
		{
			"value": "SingleFamilyResidence",
			"label": "Single family residence"
		},
		{
			"value": "Suite",
			"label": "Suite"
		},
		{
			"value": "Room",
			"label": "Room"
		}
	],
	"RESTRICTED_DIETS": [
		{
			"value": "DiabeticDiet",
			"label": "Diabetic"
		},
		{
			"value": "GlutenFreeDiet",
			"label": "Gluten free"
		},
		{
			"value": "HalalDiet",
			"label": "Halal"
		},
		{
			"value": "HinduDiet",
			"label": "Hindu"
		},
		{
			"value": "KosherDiet",
			"label": "Kosher"
		},
		{
			"value": "LowCalorieDiet",
			"label": "Low calorie"
		},
		{
			"value": "LowFatDiet",
			"label": "Low fat"
		},
		{
			"value": "LowLactoseDiet",
			"label": "Low lactose"
		},
		{
			"value": "LowSaltDiet",
			"label": "Low salt"
		},
		{
			"value": "VeganDiet",
			"label": "Vegan"
		},
		{
			"value": "VegetarianDiet",
			"label": "Vegetarian"
		}
	],
	"MEDICAL_SPECIALTIES": [
		{
			"value": "Anesthesia",
			"label": "Anesthesia"
		},
		{
			"value": "Cardiovascular",
			"label": "Cardiovascular"
		},
		{
			"value": "CommunityHealth",
			"label": "Community health"
		},
		{
			"value": "Dentistry",
			"label": "Dentistry"
		},
		{
			"value": "Dermatologic",
			"label": "Dermatologic"
		},
		{
			"value": "DietNutrition",
			"label": "Diet nutrition"
		},
		{
			"value": "Emergency",
			"label": "Emergency"
		},
		{
			"value": "Endocrine",
			"label": "Endocrine"
		},
		{
			"value": "Gastroenterologic",
			"label": "Gastroenterologic"
		},
		{
			"value": "Genetic",
			"label": "Genetic"
		},
		{
			"value": "Geriatric",
			"label": "Geriatric"
		},
		{
			"value": "Gynecologic",
			"label": "Gynecologic"
		},
		{
			"value": "Hematologic",
			"label": "Hematologic"
		},
		{
			"value": "Infectious",
			"label": "Infectious"
		},
		{
			"value": "LaboratoryScience",
			"label": "Laboratory science"
		},
		{
			"value": "Midwifery",
			"label": "Midwifery"
		},
		{
			"value": "Musculoskeletal",
			"label": "Musculoskeletal"
		},
		{
			"value": "Neurologic",
			"label": "Neurologic"
		},
		{
			"value": "Nursing",
			"label": "Nursing"
		},
		{
			"value": "Obstetric",
			"label": "Obstetric"
		},
		{
			"value": "Oncologic",
			"label": "Oncologic"
		},
		{
			"value": "Optometric",
			"label": "Optometric"
		},
		{
			"value": "Otolaryngologic",
			"label": "Otolaryngologic"
		},
		{
			"value": "Pathology",
			"label": "Pathology"
		},
		{
			"value": "Pediatric",
			"label": "Pediatric"
		},
		{
			"value": "PharmacySpecialty",
			"label": "Pharmacy specialty"
		},
		{
			"value": "Physiotherapy",
			"label": "Physiotherapy"
		},
		{
			"value": "PlasticSurgery",
			"label": "Plastic surgery"
		},
		{
			"value": "Podiatric",
			"label": "Podiatric"
		},
		{
			"value": "PrimaryCare",
			"label": "Primary care"
		},
		{
			"value": "Psychiatric",
			"label": "Psychiatric"
		},
		{
			"value": "PublicHealth",
			"label": "Public health"
		},
		{
			"value": "Pulmonary",
			"label": "Pulmonary"
		},
		{
			"value": "Radiography",
			"label": "Radiography"
		},
		{
			"value": "Renal",
			"label": "Renal"
		},
		{
			"value": "RespiratoryTherapy",
			"label": "Respiratory therapy"
		},
		{
			"value": "Rheumatologic",
			"label": "Rheumatologic"
		},
		{
			"value": "SpeechPathology",
			"label": "Speech pathology"
		},
		{
			"value": "Surgical",
			"label": "Surgical"
		},
		{
			"value": "Toxicologic",
			"label": "Toxicologic"
		},
		{
			"value": "Urologic",
			"label": "Urologic"
		}
	],
	"MEDICAL_AUDIENCES": [
		{
			"value": "MedicalAudience",
			"label": "Medical audience"
		},
		{
			"value": "Patient",
			"label": "Patient"
		}
	],
	"MEDICAL_ABOUT_TYPES": [
		{
			"value": "MedicalCondition",
			"label": "Medical condition"
		},
		{
			"value": "Drug",
			"label": "Drug"
		},
		{
			"value": "MedicalProcedure",
			"label": "Medical procedure"
		}
	],
	"MEDICAL_ASPECTS": [
		{
			"value": "signOrSymptom",
			"label": "sign Or Symptom"
		},
		{
			"value": "riskFactor",
			"label": "risk Factor"
		},
		{
			"value": "possibleTreatment",
			"label": "possible Treatment"
		}
	],
	"ALBUM_PRODUCTION_TYPES": [
		{
			"value": "CompilationAlbum",
			"label": "Compilation"
		},
		{
			"value": "DJMixAlbum",
			"label": "DJ mix"
		},
		{
			"value": "DemoAlbum",
			"label": "Demo"
		},
		{
			"value": "LiveAlbum",
			"label": "Live"
		},
		{
			"value": "MixtapeAlbum",
			"label": "Mixtape"
		},
		{
			"value": "RemixAlbum",
			"label": "Remix"
		},
		{
			"value": "SoundtrackAlbum",
			"label": "Soundtrack"
		},
		{
			"value": "SpokenWordAlbum",
			"label": "Spoken word"
		},
		{
			"value": "StudioAlbum",
			"label": "Studio"
		}
	],
	"ALBUM_RELEASE_TYPES": [
		{
			"value": "AlbumRelease",
			"label": "Album"
		},
		{
			"value": "BroadcastRelease",
			"label": "Broadcast"
		},
		{
			"value": "EPRelease",
			"label": "EP"
		},
		{
			"value": "SingleRelease",
			"label": "Single"
		}
	],
	"ARTWORK_UNITS": [
		{
			"value": "cm",
			"label": "cm"
		},
		{
			"value": "mm",
			"label": "mm"
		},
		{
			"value": "in",
			"label": "in"
		},
		{
			"value": "m",
			"label": "m"
		}
	]
};
export const TYPE_FLAGS = {
	"paywalled": [
		"content",
		"article",
		"news",
		"event",
		"recipe",
		"review",
		"course",
		"poll",
		"faq",
		"quote",
		"timeline",
		"gallery",
		"achievement",
		"announcement",
		"business",
		"location",
		"social",
		"software",
		"video",
		"howto",
		"qa",
		"podcast",
		"movie",
		"movieseries",
		"book",
		"bookseries",
		"dataset",
		"claim",
		"fact",
		"quiz",
		"realestate",
		"vacationrental",
		"menu",
		"tvseries",
		"tvepisode",
		"medical",
		"music",
		"glossary",
		"podcastseries",
		"comicseries",
		"comicissue"
	],
	"subtype": {
		"article": "SUBTYPES.article",
		"business": "SUBTYPES.business",
		"event": "SUBTYPES.event",
		"location": "SUBTYPES.location",
		"news": "SUBTYPES.news",
		"organization": "SUBTYPES.organization",
		"product": "SUBTYPES.product",
		"social": "SUBTYPES.social",
		"software": "SUBTYPES.software"
	},
	"subheadline": [
		"product",
		"profile",
		"music",
		"artist"
	],
	"envelopeOnly": [
		"content",
		"article",
		"news",
		"quote"
	]
};
export const INJECTED = {
	"paywalled": {
		"type": "boolean",
		"label": "Paywalled",
		"note": "emits isAccessibleForFree: False on CreativeWork / Event / Place itemtypes",
		"control": "toggle",
		"appliesTo": "PAYWALL_TYPES"
	}
};
