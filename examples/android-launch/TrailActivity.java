package dev.rnawesome.traillaunch;

import android.app.Activity;
import android.os.Bundle;
import android.view.Gravity;
import android.widget.LinearLayout;
import android.widget.TextView;

public class TrailActivity extends Activity {
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getSplashScreen().setOnExitAnimationListener(screen ->
            screen.animate().alpha(0f).setDuration(520).withEndAction(screen::remove).start()
        );

        LinearLayout home = new LinearLayout(this);
        home.setOrientation(LinearLayout.VERTICAL);
        home.setGravity(Gravity.CENTER);
        home.setBackgroundColor(0xFF111B36);
        home.addView(label("TRAIL GUIDE", 15, 0xFF7AE4D0));
        home.addView(label("Pine Lake", 38, 0xFFFFFFFF));
        home.addView(label("4 km    /    Easy", 18, 0xFFFFD376));
        setContentView(home);
    }

    private TextView label(String text, int size, int color) {
        TextView view = new TextView(this);
        view.setGravity(Gravity.CENTER);
        view.setLayoutParams(new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT));
        view.setText(text);
        view.setTextColor(color);
        view.setTextSize(size);
        view.setPadding(0, 12, 0, 12);
        return view;
    }
}
