package com.dylr.app.Utils

import android.content.Context
import android.graphics.Typeface
import android.util.AttributeSet
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.ViewGroup
import android.view.animation.Animation
import android.view.animation.TranslateAnimation
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.TextView
import androidx.annotation.ColorInt
import com.dylr.app.R

open class SlideButton @JvmOverloads constructor(
    context: Context, attrs: AttributeSet? = null, defStyleAttr: Int = 0
) : FrameLayout(context, attrs, defStyleAttr) {
    private val floatView: View
    private val floatViewLayoutParams: LayoutParams

    private val textView: TextView

    private val radioAutoScroll = 0.66f
    private val radius2 = 45f

    init {
        layoutParams = ViewGroup.LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT)

        isClickable = true

        val txtLayoutParams = LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.WRAP_CONTENT).apply {
            gravity = Gravity.CENTER_VERTICAL
            topMargin = context.dp2px(radius2) - context.dp2px(8f)
        }
        textView = TextView(context)
        textView.gravity = Gravity.CENTER
        this.addView(textView, txtLayoutParams)

        floatViewLayoutParams = LayoutParams(context.dp2px(radius2), context.dp2px(radius2)).apply {
            gravity = Gravity.CENTER_VERTICAL
            topMargin = context.dp2px(5f)
            bottomMargin = context.dp2px(5f)
        }

        floatView = ImageView(context).apply {
            layoutParams = floatViewLayoutParams
            setImageResource(R.drawable.call)
        }
        this.addView(floatView)

//        this.setBackgroundResource(R.drawable.horizontal_bar) // Consider changing this drawable to a vertical one
    }

    fun setText(text: CharSequence) {
        textView.text = text
    }

    fun setTextSize(size: Float) {
        textView.textSize = size
    }

    fun setTextSize(unit: Int, size: Float) {
        textView.setTextSize(unit, size)
    }

    fun setTextColor(@ColorInt resId: Int) {
        textView.setTextColor(resId)
    }

    fun setTextStyle(tf: Typeface) {
        textView.typeface = tf
    }

    fun setGravity(gravity: Int) {
        textView.gravity = gravity
    }

    override fun onInterceptTouchEvent(ev: MotionEvent?): Boolean {
        return true
    }

    private var lastX: Float = 0f
    private var lastY: Float = 0f

    override fun onTouchEvent(event: MotionEvent): Boolean {
        when (event.action) {
            MotionEvent.ACTION_MOVE -> {
                val deltaY = event.y - lastY

                if (Math.abs(deltaY) > Math.abs(event.x - lastX)) {
                    val distanceY = Math.max(-floatView.top.toFloat(),
                        Math.min(deltaY, measuredHeight - floatView.bottom.toFloat() - floatViewLayoutParams.bottomMargin))

                    val newFloatViewTop = floatView.top + distanceY.toInt()
                    floatView.layout(floatView.left, newFloatViewTop, floatView.right, newFloatViewTop + floatView.height)
                    notifyTextAlpha(newFloatViewTop)
                }
            }
            MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> {
                if (event.y < measuredHeight * radioAutoScroll) {
                    autoScrollToStart(floatViewLayoutParams.topMargin - floatView.top.toFloat())
                } else {
                    autoScrollToEnd((measuredHeight - floatView.bottom - floatViewLayoutParams.bottomMargin).toFloat())
                }
            }
        }
        lastX = event.x
        lastY = event.y

        return true
    }

    private fun notifyTextAlpha(floatViewTop: Int) {
        // Adjust alpha change logic if needed
    }

    private fun autoScroll(deltaY: Float, toStart: Boolean) {
        val translateAnimation = TranslateAnimation(0f, 0f, 0f, deltaY)
        translateAnimation.duration = 100
        translateAnimation.setAnimationListener(object : Animation.AnimationListener {
            override fun onAnimationRepeat(animation: Animation?) {}
            override fun onAnimationEnd(animation: Animation?) {
                floatView.clearAnimation()
                val newFloatViewTop = if (toStart) floatViewLayoutParams.topMargin else measuredHeight - floatView.height - floatViewLayoutParams.bottomMargin
                floatView.layout(floatView.left, newFloatViewTop, floatView.right, newFloatViewTop + floatView.height)
                notifyTextAlpha(newFloatViewTop)
            }

            override fun onAnimationStart(animation: Animation?) {}
        })
        floatView.startAnimation(translateAnimation)
    }

    private fun autoScrollToEnd(deltaY: Float) = autoScroll(deltaY, false)

    private fun autoScrollToStart(deltaY: Float) = autoScroll(deltaY, true)
}
