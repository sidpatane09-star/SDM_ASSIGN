package com.sunbeam;

import java.util.List;

import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;


public class Question_1 {

    static void delay(int ms) {
        try {
            Thread.sleep(ms);
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
    }

    public static void main(String[] args) {

        String url =
            "https://nilesh-g.github.io/learn-web/HTML/demo14.html";

        ChromeOptions options = new ChromeOptions();
//        options.addArguments("-headless");

        ChromeDriver driver = new ChromeDriver(options);

        try {
            driver.get(url);
            delay(2000);

            String title = driver.getTitle();
            System.out.println("Page Title: " + title);

            WebElement table = driver.findElement(By.tagName("table"));

            List<WebElement> rows =
                table.findElements(By.tagName("tr"));

            for (WebElement row : rows) {

                List<WebElement> columns =
                    row.findElements(By.xpath("./th | ./td"));

                for (WebElement column : columns) {
                    System.out.print(column.getText() + "\t");
                }

                System.out.println();
            }

            delay(2000);

        } finally {
            driver.quit();
        }
    }
}