#!/bin/sh

echo "Injecting runtime environment variables into index.html..."

CONFIG_BLOCK=$(cat << EOF
    <script id="mybotia-env-config">
      window._env_ = {
        REACT_APP_SERVER_BASE_URL: "$REACT_APP_SERVER_BASE_URL"
      };
    </script>
    <!-- END: MyBotIA Config -->
EOF
)
# Use sed to replace the config block in index.html
# Using pattern space to match across multiple lines
echo "$CONFIG_BLOCK" | sed -i.bak '
  /<!-- BEGIN: MyBotIA Config -->/,/<!-- END: MyBotIA Config -->/{
    /<!-- BEGIN: MyBotIA Config -->/!{
      /<!-- END: MyBotIA Config -->/!d
    }
    /<!-- BEGIN: MyBotIA Config -->/r /dev/stdin
    /<!-- END: MyBotIA Config -->/d
  }
' build/index.html
rm -f build/index.html.bak
