extends Node2D

var bubbles: Array[Dictionary] = []
var elapsed := 0.0
var score := 0
var best := 0
var remaining := 30.0
var font: Font
const SAVE := "user://orbital-garden.json"

func _ready() -> void:
	font = ThemeDB.fallback_font
	if FileAccess.file_exists(SAVE):
		var value = JSON.parse_string(FileAccess.get_file_as_string(SAVE))
		if value is Dictionary:
			best = int(value.get("best", 0))
	for i in range(6):
		bubbles.append(_bubble(i))
	if "--self-test" in OS.get_cmdline_user_args():
		call_deferred("_self_test")

func _bubble(index: int) -> Dictionary:
	return {"center": Vector2(130.0 + index * 145.0, 300.0 + sin(index * 1.8) * 110.0), "phase": randf() * TAU, "radius": randf_range(27.0, 43.0)}

func _process(delta: float) -> void:
	elapsed += delta
	remaining = maxf(0.0, remaining - delta)
	queue_redraw()

func _position(bubble: Dictionary) -> Vector2:
	return bubble.center + Vector2(sin(elapsed * 0.8 + bubble.phase) * 25.0, cos(elapsed + bubble.phase) * 22.0)

func _input(event: InputEvent) -> void:
	if event is InputEventKey and event.pressed and event.keycode == KEY_SPACE:
		score = 0
		remaining = 30.0
	if remaining <= 0.0:
		return
	var hit := false
	var point := Vector2.ZERO
	if event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_LEFT:
		point = event.position
		hit = true
	if event is InputEventScreenTouch and event.pressed:
		point = event.position
		hit = true
	if hit:
		for i in range(bubbles.size()):
			if point.distance_to(_position(bubbles[i])) <= float(bubbles[i].radius):
				score += 1
				if score > best:
					best = score
					_save()
				bubbles[i] = _bubble(i)
				break

func _save() -> void:
	var file := FileAccess.open(SAVE, FileAccess.WRITE)
	if file:
		file.store_string(JSON.stringify({"best": best}))
		file.close()

func _draw() -> void:
	if not font:
		return
	draw_rect(Rect2(0, 0, 1000, 650), Color("071e2c"))
	for i in range(8):
		draw_arc(Vector2(500, 880), 420.0 + i * 33.0, PI, TAU, 80, Color(0.1, 0.8, 0.85, 0.035), 2.0, true)
	draw_string(font, Vector2(54, 61), "MAKE APP · CREATOR KIT", HORIZONTAL_ALIGNMENT_LEFT, -1, 15, Color("9acbd4"))
	draw_string(font, Vector2(51, 120), "Orbital Garden", HORIZONTAL_ALIGNMENT_LEFT, -1, 44, Color("f1fffd"))
	draw_string(font, Vector2(54, 157), "Catch a little light. Click or tap the floating orbs.", HORIZONTAL_ALIGNMENT_LEFT, -1, 19, Color("b4d9df"))
	for bubble in bubbles:
		var point := _position(bubble)
		var radius: float = bubble.radius
		draw_circle(point, radius + 7.0, Color(0.05, 0.8, 0.8, 0.045))
		draw_circle(point, radius, Color("137b91"))
		draw_circle(point + Vector2(-radius * 0.17, -radius * 0.2), radius * 0.78, Color("20c4bd"))
		draw_circle(point + Vector2(-radius * 0.27, -radius * 0.36), radius * 0.27, Color(0.87, 1.0, 1.0, 0.85))
		draw_arc(point, radius, 0, TAU, 64, Color("a6f9f3"), 1.0, true)
	draw_line(Vector2(54, 535), Vector2(946, 535), Color("285767"), 1.0)
	draw_string(font, Vector2(54, 582), "SCORE  %02d" % score, HORIZONTAL_ALIGNMENT_LEFT, -1, 24, Color("ebfffc"))
	draw_string(font, Vector2(332, 582), "BEST  %02d" % best, HORIZONTAL_ALIGNMENT_LEFT, -1, 24, Color("94e9cb"))
	draw_string(font, Vector2(735, 582), "%02ds remaining" % ceili(remaining), HORIZONTAL_ALIGNMENT_LEFT, -1, 22, Color("b8e2e7"))
	draw_string(font, Vector2(54, 620), "Space starts a fresh round. Your best score is saved on this computer.", HORIZONTAL_ALIGNMENT_LEFT, -1, 15, Color("9acbd4"))
	if remaining <= 0.0:
		draw_string(font, Vector2(360, 315), "A lovely little pause.", HORIZONTAL_ALIGNMENT_LEFT, -1, 30, Color("ffffff"))

func _self_test() -> void:
	best = maxi(best, 3)
	_save()
	var saved = JSON.parse_string(FileAccess.get_file_as_string(SAVE))
	assert(saved is Dictionary and int(saved.best) == best)
	print("GARDEN_SELF_TEST_OK")
	get_tree().quit(0)
