function onSectionHit()
	local scale = 1
	if mustHitSection then --It's boyfriend's turn
		scale = 1.25
	end

	doTweenX('my example tween x', 'boyfriend.scale', scale, 0.5, 'sineOut')
	doTweenY('my example tween y', 'boyfriend.scale', scale, 0.5, 'sineOut')
end