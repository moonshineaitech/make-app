> Historical Make App campaign. For the current Unsloppable.io product, use [the current seller materials](unsloppable/README.md).

# Creator Kit and campaign materials

**Current branding:** Make App is now Unsloppable.io. Use the [new Unsloppable.io campaign and Gumroad drafts](unsloppable/README.md) for the 0.26 kit. The materials below describe the historical 0.23 offer and retain their original filenames.

**Make App** is the free MIT packaging tool. **An exported app** is the separate file a user creates. The optional **Windows Creator Kit** is a prepared examples-and-guides bundle. It does not unlock exclusive software features.

The Gumroad listing, suggested $19 price and launch messages remain drafts. No checkout URL is published. Generated private user apps and customer data are excluded. Download the free converter from the [main README](../README.md#download-make-app).

## For a first-time viewer

- [Start here: downloads and first EXE](QUICKSTART.md)
- [Buyer questions](BUYER-FAQ.md)
- [Full product description](GUMROAD-LISTING.md)
- [Buyer welcome message](BUYER-WELCOME.md)

## For the seller

- [Exact Gumroad fields and upload order](GUMROAD-FIELDS.md)
- [Positioning, price arithmetic and launch plan](OFFER-AND-LAUNCH-PLAN.md)
- [X, community and email drafts](LAUNCH-COPY.md), [short X draft](X-SHORT-POST.txt)
- [Support reply templates](SUPPORT-REPLIES.md)

The file references in seller drafts describe the separately prepared local bundle. Uploading the source repository does not supply the kit's ready-to-run EXEs. Choose the actual price, seller contact and refund policy before publishing; replace the Gumroad URL placeholder only after verifying a real listing.

## Images

![Eight campaign panels](campaign/preview-sheet.jpg)

| Order | Image | Purpose |
| --- | --- | --- |
| 1 | [Main cover](campaign/01-cover.png) | What the product does |
| 2 | [Workflow](campaign/02-workflow.png) | Choose, create, download |
| 3 | [Sharing](campaign/03-share.png) | The finished files |
| 4 | [Included examples](campaign/04-included.png) | Notes, game and starter projects |
| 5 | [Actual interface](campaign/05-designs.png) | Midnight and Botanical appearances |
| 6 | [Project support](campaign/06-projects.png) | Supported paths and requirements |
| 7 | [Coding tools](campaign/07-coding-tools.png) | Optional independent local connections |
| 8 | [Before buying](campaign/08-before-buying.png) | Clear scope and free alternative |

Numbered covers are 1600 × 900. [Botanical alternate](campaign/cover-botanical.png) replaces cover 1; [1000 × 1000 thumbnail](campaign/thumbnail.png) is separate. Also supplied: [wide social](campaign/social-wide.png), [square social](campaign/social-square.png), [vertical story](campaign/social-story.png). Keep carousel covers within the current [official image requirements](https://gumroad.com/help/article/60-adding-a-cover-image).

## Edit and rerender

Open [editable/campaign.html](editable/campaign.html) locally. Its HTML contains the exact panel text and layout, with local art, fonts and captures. Run the renderer with an Electron executable, for example from the repository root:

```powershell
& './node_modules/electron/dist/electron.exe' './marketing/editable/render.cjs'
```

On Mac/Linux, use your matching Electron executable. Clear ELECTRON_RUN_AS_NODE if it is set. Output goes to marketing/campaign; the renderer writes RENDER-VERIFICATION.json beside the layout. Existing layouts need no model/API call. The [prompt set](editable/IMAGE-PROMPTS.json) records the built-in image generation used for the two decorative backgrounds.

Creator, Notes and Godot screenshots show the actual public examples; source/output paths in creator captures are shortened for privacy. Glass-folder backgrounds are decorative generated artwork, not product screenshots. File and connection diagrams explain the workflow, not endorsements. Retain [font and icon notices](editable/Assets/Licenses/geist.txt), [Lucide notices](editable/Assets/Licenses/lucide.txt) and the repository license when redistributing these materials. Earlier cover/thumbnail files are retained alongside this new campaign.
