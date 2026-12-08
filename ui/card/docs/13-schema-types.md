# 13. Schema.org types

Every card from data has a `schemaType`. It decides which fields the card's `details` take,
how the renderer lays out the text area, and which schema.org type the card's structured
data declares. The renderer knows **59 types**, listed below in the same twelve groups as the
[schema.org demo page](https://v4.browser.style/ui/card/demo/schema.html).

![Three cards from the schema.org demo page: a café with address, rating and opening hours, a menu with an accordion of courses, and a recipe with times and ingredients. A chip on each image names its schema.org type](assets/guide/schema.jpg)

*Screenshot: [schema.html](https://v4.browser.style/ui/card/demo/schema.html), Food and drink,
at 1200px.*

```json
{ "fields": { "schemaType": "recipe", "headline": "Classic Spaghetti Carbonara", "details": { "prepTime": "PT15M" } } }
```

The first column links to the type's notes in [schema.md](schema.md), and the second to its
definition on schema.org. The fields of each type are in
[card.model.md § Per-type details](card.model.md#per-type-details).

## All types

### Editorial and journalism

| `schemaType` | schema.org type | Use it for |
|---|---|---|
| [`content`](schema.md#content--creativework-fallback) | [`CreativeWork`](https://schema.org/CreativeWork) | Any piece of content without a more specific type; the fallback for an unknown `schemaType` |
| [`article`](schema.md#article--article) | [`Article`](https://schema.org/Article) | An article or blog post |
| [`news`](schema.md#news--newsarticle) | [`NewsArticle`](https://schema.org/NewsArticle) | A news story, optionally behind a paywall |
| [`quote`](schema.md#quote--quotation) | [`Quotation`](https://schema.org/Quotation) | A quotation with its speaker |
| [`claim`](schema.md#fact-check--claimreview) | [`ClaimReview`](https://schema.org/ClaimReview) | A fact check: a claim and its rating |
| [`fact`](schema.md#fact--statement) | [`Statement`](https://schema.org/Statement) | A single fact or statement, with its source |

### Commerce and offers

| `schemaType` | schema.org type | Use it for |
|---|---|---|
| [`product`](schema.md#product--product-subtype-productgroup) | [`Product`](https://schema.org/Product) | A product with price, availability and rating; a product with variants (colour, size) as a group |
| [`software`](schema.md#software--softwareapplication) | [`SoftwareApplication`](https://schema.org/SoftwareApplication) | An app or a video game |
| [`comparison`](schema.md#comparison--itemlist) | [`ItemList`](https://schema.org/ItemList) | Plans or products side by side |
| [`review`](schema.md#review--review) | [`Review`](https://schema.org/Review) | A review of a product, place or work, with a rating |
| [`membership`](schema.md#membership--offer) | [`Offer`](https://schema.org/Offer) | A membership or subscription offer |
| [`loyalty`](schema.md#loyalty-programme--memberprogram) | [`MemberProgram`](https://schema.org/MemberProgram) | A loyalty programme and its tiers |
| [`booking`](schema.md#booking--reservation) | [`Reservation`](https://schema.org/Reservation) | A reservation: a table, a room, a ticket |

### Screen

| `schemaType` | schema.org type | Use it for |
|---|---|---|
| [`movieseries`](schema.md#movie-series--movieseries) | [`MovieSeries`](https://schema.org/MovieSeries) | A film series |
| [`movie`](schema.md#movie--movie) | [`Movie`](https://schema.org/Movie) | A film |
| [`tvseries`](schema.md#tv-series--tvseries) | [`TVSeries`](https://schema.org/TVSeries) | A TV series |
| [`tvepisode`](schema.md#tv-episode--tvepisode) | [`TVEpisode`](https://schema.org/TVEpisode) | One episode of a TV series |
| [`video`](schema.md#video--videoobject) | [`VideoObject`](https://schema.org/VideoObject) | A video |

### Audio

| `schemaType` | schema.org type | Use it for |
|---|---|---|
| [`podcastseries`](schema.md#podcast-series--podcastseries) | [`PodcastSeries`](https://schema.org/PodcastSeries) | A podcast show |
| [`podcast`](schema.md#podcast--podcastepisode) | [`PodcastEpisode`](https://schema.org/PodcastEpisode) | One podcast episode, with an audio player |
| [`musicgroup`](schema.md#band--musicgroup) | [`MusicGroup`](https://schema.org/MusicGroup) | A band or artist group |
| [`music`](schema.md#album--musicalbum) | [`MusicAlbum`](https://schema.org/MusicAlbum) | A music album and its tracks |

### Books, comics and pictures

| `schemaType` | schema.org type | Use it for |
|---|---|---|
| [`bookseries`](schema.md#book-series--bookseries) | [`BookSeries`](https://schema.org/BookSeries) | A series of books |
| [`book`](schema.md#book--book) | [`Book`](https://schema.org/Book) | A book, with ISBN and formats |
| [`comicseries`](schema.md#comic-series--comicseries) | [`ComicSeries`](https://schema.org/ComicSeries) | A comic series |
| [`comicissue`](schema.md#comic-issue--comicissue) | [`ComicIssue`](https://schema.org/ComicIssue) | One comic issue, with its creators |
| [`gallery`](schema.md#gallery--imagegallery) | [`ImageGallery`](https://schema.org/ImageGallery) | A gallery of images, shown as a carousel |
| [`artwork`](schema.md#artwork--visualartwork) | [`VisualArtwork`](https://schema.org/VisualArtwork) | A painting, print, sculpture or photograph, with artist, medium and size |

### Learning and reference

| `schemaType` | schema.org type | Use it for |
|---|---|---|
| [`course`](schema.md#course--course) | [`Course`](https://schema.org/Course) | A course, with provider and schedule |
| [`achievement`](schema.md#achievement--educationaloccupationalcredential) | [`EducationalOccupationalCredential`](https://schema.org/EducationalOccupationalCredential) | A certificate, badge or credential |
| [`goal`](schema.md#goal--achieveaction) | [`AchieveAction`](https://schema.org/AchieveAction) | A personal goal with target and progress |
| [`quiz`](schema.md#quiz--quiz-three-cards-one-type-different-eligibility) | [`Quiz`](https://schema.org/Quiz) | A quiz: multiple choice, a flashcard or a carousel of questions |
| [`howto`](schema.md#how-to--howto) | [`HowTo`](https://schema.org/HowTo) | Step-by-step instructions, with supplies and tools |
| [`glossary`](schema.md#glossary--definedtermset) | [`DefinedTermSet`](https://schema.org/DefinedTermSet) | A set of defined terms |

### People, work and history

| `schemaType` | schema.org type | Use it for |
|---|---|---|
| [`profile`](schema.md#profile--person) | [`Person`](https://schema.org/Person) | A person: author, speaker, team member |
| [`artist`](schema.md#artist--person) | [`Person`](https://schema.org/Person) | A person who creates work, such as a comic artist |
| [`organization`](schema.md#organization--organization) | [`Organization`](https://schema.org/Organization) | A company or organisation, with offices |
| [`job`](schema.md#job--jobposting) | [`JobPosting`](https://schema.org/JobPosting) | A job opening |
| [`timeline`](schema.md#timeline--eventseries) | [`EventSeries`](https://schema.org/EventSeries) | A series of dated events |

### Food and drink

| `schemaType` | schema.org type | Use it for |
|---|---|---|
| [`business`](schema.md#business--localbusiness-subtype-cafeorcoffeeshop) | [`LocalBusiness`](https://schema.org/LocalBusiness) | A local business, with address and opening hours |
| [`menu`](schema.md#menu--menu) | [`Menu`](https://schema.org/Menu) | A menu with priced items and diets |
| [`recipe`](schema.md#recipe--recipe) | [`Recipe`](https://schema.org/Recipe) | A recipe, with times, ingredients and steps |

### Places, events and property

| `schemaType` | schema.org type | Use it for |
|---|---|---|
| [`location`](schema.md#location--place) | [`Place`](https://schema.org/Place) | A place, with an address and a map |
| [`places`](schema.md#places--itemlist-two-cards) | [`ItemList`](https://schema.org/ItemList) | A list of places: offices, homes |
| [`event`](schema.md#event--event) | [`Event`](https://schema.org/Event) | An event, with date, place and tickets, and an optional countdown; a sports match (subtype `SportsEvent`) with teams and score |
| [`realestate`](schema.md#real-estate--realestatelisting) | [`RealEstateListing`](https://schema.org/RealEstateListing) | A home for sale or rent |
| [`vacationrental`](schema.md#vacation-rental--vacationrental) | [`VacationRental`](https://schema.org/VacationRental) | A holiday rental |

### Sport

| `schemaType` | schema.org type | Use it for |
|---|---|---|
| [`workout`](schema.md#workout--exerciseplan) | [`ExercisePlan`](https://schema.org/ExercisePlan) | A training session or programme, with its exercises |

The other sport cards use existing types with a subtype: a match is an `event` (`SportsEvent`), a team an `organization` (`SportsTeam`), a stadium a `location` (`StadiumOrArena`), and an athlete a `profile` with `memberOf`. [schema.md § Sport](schema.md#sport--five-cards) shows all five.

A quiz deck finishes the section: one offset card per question, each with its own image, and a step bar above the slides. It is the `quiz` type with the `quiz-steps` preset. Add `image` and `imageAlt` to a question to give it its own picture.

![The sport quiz deck: a dark text panel with the question and four options, overlapping a stadium photo, with a step bar and arrows above](assets/guide/sport-quiz.jpg)

### Community and support

| `schemaType` | schema.org type | Use it for |
|---|---|---|
| [`faq`](schema.md#faq--faqpage) | [`FAQPage`](https://schema.org/FAQPage) | Questions and answers, as an accordion |
| [`qa`](schema.md#qa--qapage) | [`QAPage`](https://schema.org/QAPage) | One question with its answers, as on a forum |
| [`poll`](schema.md#poll--question) | [`Question`](https://schema.org/Question) | A poll with options and results |
| [`contact`](schema.md#contact--contactpoint) | [`ContactPoint`](https://schema.org/ContactPoint) | Ways to get in touch |
| [`social`](schema.md#social--socialmediaposting) | [`SocialMediaPosting`](https://schema.org/SocialMediaPosting) | A social media post or forum post |

### Data, health and operations

| `schemaType` | schema.org type | Use it for |
|---|---|---|
| [`statistic`](schema.md#statistic--observation) | [`Observation`](https://schema.org/Observation) | A number with its unit and trend |
| [`dataset`](schema.md#dataset--dataset) | [`Dataset`](https://schema.org/Dataset) | A dataset, with downloads |
| [`filelist`](schema.md#file-list--itemlist) | [`ItemList`](https://schema.org/ItemList) | A list of files to download |
| [`medical`](schema.md#health--medicalwebpage) | [`MedicalWebPage`](https://schema.org/MedicalWebPage) | A health page about a condition, drug or procedure |
| [`announcement`](schema.md#announcement--specialannouncement) | [`SpecialAnnouncement`](https://schema.org/SpecialAnnouncement) | An important announcement |
| [`service`](schema.md#service--service) | [`Service`](https://schema.org/Service) | A service, with offers and reviews |

Three types share a schema.org type with another key, because they are different kinds of
card: `profile` and `artist` are both `Person`, and `comparison`, `places` and `filelist` are
all `ItemList`.

## Subtypes

Some types take a more specific schema.org type through `details.subtype`. A `business` card
for a café is a `CafeOrCoffeeShop`, and a `software` card for a game is a `VideoGame`:

```json
{ "fields": { "schemaType": "business", "details": { "subtype": "CafeOrCoffeeShop" } } }
```

The renderer accepts only the subtypes in this list, and falls back to the base type for
anything else:

| `schemaType` | Allowed `details.subtype` values |
|---|---|
| `article` | `BlogPosting`, `TechArticle`, `APIReference`, `ScholarlyArticle`, `Report`, `SatiricalArticle`, `AdvertiserContentArticle` |
| `business` | `Restaurant`, `CafeOrCoffeeShop`, `Bakery`, `BarOrPub`, `FastFoodRestaurant`, `IceCreamShop`, `Winery`, `Brewery`, `Distillery`, `Store`, `Hotel`, `Resort`, `BedAndBreakfast`, `Motel`, `Hostel`, `Campground`, `BeautySalon`, `DaySpa`, `HealthClub`, `AutoRepair`, `AutoDealer`, `AutoRental`, `GasStation`, `Dentist`, `MedicalClinic`, `Pharmacy`, `Physician`, `RealEstateAgent`, `TravelAgency`, `Library`, `GovernmentOffice`, `ProfessionalService`, `LegalService`, `Attorney`, `FinancialService`, `AccountingService`, `InsuranceAgency`, `HomeAndConstructionBusiness`, `GeneralContractor`, `Plumber`, `Electrician`, `RoofingContractor`, `HVACBusiness`, `MovingCompany`, `Locksmith`, `MedicalBusiness`, `Hospital`, `HealthAndBeautyBusiness`, `HairSalon`, `FoodEstablishment`, `LodgingBusiness`, `AutomotiveBusiness`, `ClothingStore`, `FurnitureStore`, `JewelryStore`, `Florist`, `SelfStorage`, `EntertainmentBusiness`, `SportsActivityLocation`, `ShoppingCenter` |
| `event` | `SportsEvent`, `MusicEvent`, `TheaterEvent`, `ScreeningEvent`, `ComedyEvent`, `DanceEvent`, `ExhibitionEvent`, `FoodEvent`, `LiteraryEvent`, `BusinessEvent`, `EducationEvent`, `ChildrensEvent`, `SocialEvent`, `SaleEvent`, `Festival`, `Hackathon`, `PublicationEvent`, `CourseInstance`, `BroadcastEvent` |
| `location` | `TouristAttraction`, `TouristDestination`, `LandmarksOrHistoricalBuildings`, `Accommodation`, `Apartment`, `House`, `SingleFamilyResidence`, `Room`, `Suite`, `Residence`, `ApartmentComplex`, `GatedResidenceCommunity`, `CivicStructure`, `Park`, `Beach`, `Campground`, `Church`, `Museum`, `Airport`, `TrainStation`, `Mountain`, `EventVenue`, `StadiumOrArena` |
| `news` | `ReportageNewsArticle`, `OpinionNewsArticle`, `AnalysisNewsArticle`, `BackgroundNewsArticle`, `ReviewNewsArticle` |
| `organization` | `NGO`, `Corporation`, `OnlineStore`, `OnlineBusiness`, `EducationalOrganization`, `School`, `CollegeOrUniversity`, `GovernmentOrganization`, `NewsMediaOrganization`, `MedicalOrganization`, `ResearchOrganization`, `PerformingGroup`, `MusicGroup`, `SportsOrganization`, `SportsTeam`, `Airline`, `LibrarySystem`, `WorkersUnion`, `PoliticalParty`, `FundingScheme`, `Consortium`, `Project` |
| `product` | `ProductGroup` |
| `social` | `DiscussionForumPosting`, `BlogPosting`, `LiveBlogPosting` |
| `software` | `MobileApplication`, `WebApplication`, `VideoGame` |

On the demo page the `business` and `software` cards always carry a subtype, because a
`CafeOrCoffeeShop` or a `VideoGame` tells a search engine more than `LocalBusiness` or
`SoftwareApplication` on its own.

## Rich results

Structured data and Google's rich results are two different things. Every type above emits
valid schema.org data, and some of them, such as `product`, `recipe`, `event`, `job` and
`video`, can also earn a rich result in Google Search when the card is the main content of a
page. Google has withdrawn the results for others, such as `faq` and `howto`; their data is
still valid and read by other tools. [google-rich-results.md](google-rich-results.md) goes through each type.

## Adding a type

A new type touches the renderer, the content model, the editor and the demo page. The
repository has a step-by-step procedure for it in the `add-schema` skill
(`.claude/skills/add-schema/`), and [schema.md](schema.md) records the decisions behind every
type that exists.

Back to [the contents](README.md).
